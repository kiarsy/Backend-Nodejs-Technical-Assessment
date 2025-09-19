# Ethereum Blockchain Service

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```

## Endpoints
- `GET /balance/:address` - Returns ETH balance for address
- `POST /send` - Sends ETH transaction (body: `{ fromPrivateKey, toAddress, amount }`)
- `GET /network` - Returns chain ID and network name (bonus)
- `GET /token-balance/:address/:tokenAddress` - Returns ERC-20 token balance (bonus)

## Tech Stack
- Node.js
- Express
- ethers.js

## Notes
- Replace placeholder logic in controllers/routes.
- Use Goerli, Sepolia, or any public Ethereum testnet RPC.
- No frontend required.

## Result
- Eth wallet on sepolia
   - public key: `0xD6FAC08e38C7Ddd6421940F1310A6245D2435CB7`
   - private key: `0x82aa023be4c48d22b7be37338ed835034657b3bcb877af93b2ee094801ad74ae`

1. GET `http://localhost:3000/network`

      Response:
   ```JSON
   {
      "chainId": "11155111",
      "name": "sepolia"
   }
   ```
2. GET `http://localhost:3000/balance/0xD6FAC08e38C7Ddd6421940F1310A6245D2435CB7`

      Response:
   ```JSON
   {
    "address": "0xD6FAC08e38C7Ddd6421940F1310A6245D2435CB7",
    "balance": "0.049899978993238"
    }
   ```
3. GET `http://localhost:3000/token-balance/0x9Ae18109692b43e95Ae6BE5350A5Acc5211FE9a1/0xb816bb88f836ea75ca4071b46ff285f690c43bb7`

      Response:
      ```JSON
      {
      "address": "0x9Ae18109692b43e95Ae6BE5350A5Acc5211FE9a1",
      "tokenAddress": "0xb816bb88f836ea75ca4071b46ff285f690c43bb7",
      "balance": "502198914.725550257895018357"
      }
      ```
4. POST `http://localhost:3000/send`

   Request Body:
   ```JSON
   {
      "fromPrivateKey": "0x82aa023be4c48d22b7be37338ed835034657b3bcb877af93b2ee094801ad74ae",
      "toAddress": "0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe",
      "amount": "0.0001"
   }
   ```
   Response:
   ```JSON
   {
      "txHash": "0x5c902099520807388b34002a4cca843c50e508453f1c65c7cd007e42bfc14c52"
   }
   ```