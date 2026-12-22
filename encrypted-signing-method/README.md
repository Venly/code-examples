# Encrypted Signing Methods

Welcome to the Encrypted Signing Methods Example! This example demonstrates how to perform a transaction using an ecrypted signing method.

## What the Example Shows

- **Request binding**: the signing method contains an `operation` with the HTTP method and path of the request being approved, so the approval can't be used for another request. The path is taken from the outgoing request itself. The API requires a matching `operation` from 22 February 2027 in sandbox and from 22 March 2027 in production.
- **Encrypted responses**: the signing method contains a `responseEncryptionKey`, the public key of a key pair that is generated for every approval. The API encrypts the result with it, and the example decrypts the result with the private key. It rejects a successful response that is not encrypted or that belongs to another approval. In your own integration, generate the key pair on the end-user's device and never let the private key leave it.

See the [migration guide](https://docs.venly.io/docs/encrypted-pin-transfer-migration-guide) for more details.

## Setup

1. Open the `config.ts` file.

2. Supply the correct values for the following variables:
    - `API_ROOT`: The root URL of the API.
    - `BEARER_TOKEN`: The bearer token for authentication.

3. Open the `index.ts` file.

4. Replace the example values with the actual values from your account:
    - `signingMethodInput`: The signing method input of the user.
    - `requestBody`: The transaction request body, similar to the example provided.

## Running the Example

The example needs Node.js 22.12 or later.

After setting up the configuration, you can run the example by executing the following command:

```bash
npm install
npm run start
```
