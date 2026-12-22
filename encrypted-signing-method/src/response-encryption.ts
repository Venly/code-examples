import { CompactDecryptResult, compactDecrypt }    from 'jose';
import { ResponseEncryptionKey, ResponseEnvelope } from './models';

const {subtle} = globalThis.crypto;

export class ResponseEncryption {

    public generateKeyPair(): Promise<CryptoKeyPair> {
        return subtle.generateKey(
            {
                name: 'RSA-OAEP',
                modulusLength: 2048,
                publicExponent: new Uint8Array([1, 0, 1]),
                hash: 'SHA-256'
            },
            false,
            ['encrypt', 'decrypt']
        );
    }

    public async exportPublicKey(publicKey: CryptoKey): Promise<ResponseEncryptionKey> {
        const spki = await subtle.exportKey('spki', publicKey);
        return {
            type: 'RSA-OAEP-256',
            value: Buffer.from(spki).toString('base64')
        };
    }

    public async decryptResponse<T>(response: ResponseEnvelope<string>,
                                    privateKey: CryptoKey,
                                    idempotencyKey: string): Promise<T> {
        this.verifyEncrypted(response);
        const decrypted = await compactDecrypt(response.result, privateKey);
        this.verifyIdempotencyKey(decrypted, idempotencyKey);
        return JSON.parse(Buffer.from(decrypted.plaintext).toString());
    }

    private verifyEncrypted(response: ResponseEnvelope<string>): void {
        if (response.encrypted !== true) {
            throw new Error('Expected an encrypted response');
        }
    }

    private verifyIdempotencyKey(decrypted: CompactDecryptResult,
                                 idempotencyKey: string): void {
        if (decrypted.protectedHeader.idempotencyKey !== idempotencyKey) {
            throw new Error('This response belongs to another approval');
        }
    }

}
