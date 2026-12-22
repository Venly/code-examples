import axios, { InternalAxiosRequestConfig } from 'axios';
import { randomUUID }                        from 'crypto';
import { Operation, SigningMethodInput }     from './models';
import { Api }                               from './api';
import { ResponseEncryption }                from './response-encryption';
import { SigningMethod }                     from './signing-method';

export class Transaction {
    private api: Api;
    private signingMethod: SigningMethod;
    private responseEncryption: ResponseEncryption;

    constructor() {
        this.api = new Api();
        this.signingMethod = new SigningMethod();
        this.responseEncryption = new ResponseEncryption();
    }

    public async executeTransaction(sm: SigningMethodInput,
                                    body: any): Promise<{ transactionHash: string }> {
        const idempotencyKey = randomUUID();
        const responseKeys = await this.responseEncryption.generateKeyPair();
        const responseEncryptionKey = await this.responseEncryption.exportPublicKey(responseKeys.publicKey);
        const response = await this.api
                   .doPostWithInterceptor<string>(
                       '/transactions',
                       body,
                       async (request) => {
                           const operation = this.getOperation(request);
                           const smBody = this.signingMethod.buildSigningMethodRequest(sm, request.data, idempotencyKey, operation, responseEncryptionKey);
                           const encryptedSm = await this.signingMethod.encrypt(smBody);
                           request.headers.set('Encrypted-Signing-Method', this.signingMethod.encode(encryptedSm));
                           return request;
                       }
                   );
        return this.responseEncryption.decryptResponse(response, responseKeys.privateKey, idempotencyKey);
    }

    private getOperation(request: InternalAxiosRequestConfig): Operation {
        return {
            method: request.method!.toUpperCase(),
            path: new URL(axios.getUri(request)).pathname
        };
    }

}
