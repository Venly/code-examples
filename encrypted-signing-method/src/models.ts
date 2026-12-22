export interface ResponseEnvelope<T> {
    success: boolean,
    encrypted?: boolean,
    result: T;
}

export interface EncryptionKeysResponse {
    encryptionKeys: EncryptionKey[];
}

export interface EncryptionKey {
    id: string;
    keyspec: string;
    publicKey: string;
    encryptionAlgorithm: string;
}

export interface Operation {
    method: string;
    path: string;
}

export interface ResponseEncryptionKey {
    type: 'RSA-OAEP-256';
    value: string;
}

export interface SigningMethodRequest {
    id: string;
    value: string;
    idempotencyKey: string; //uuid
    signature: {
        type: string;
        value: string
    };
    operation: Operation;
    responseEncryptionKey: ResponseEncryptionKey;
}

export interface EncryptedSigningMethodRequest {
    encryption: {
        type: string;
        key: { encryptedValue: string, encryptionKeyId: string };
        iv: string;
    },
    value: string;
}

export interface RandomEncryptionResult {
    iv: string;
    key: CryptoKey;
    encryptedData: string;
}


export interface SigningMethodInput {
    id: string;
    value: string;
}
