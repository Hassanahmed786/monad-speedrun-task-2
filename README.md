# MyNFT Project

This project implements an ERC721 non-fungible token (NFT) with role-based access control using OpenZeppelin contracts.

## Features

- **ERC721 Standard:** A standard interface for non-fungible tokens.
- **Access Control:** Securely manage who can mint new tokens.
- **MINTER_ROLE:** A specific role for accounts that are allowed to create new NFTs.

## Intended Use/Application

This contract can be used as a base for various NFT projects, such as:

- Digital collectibles
- In-game items
- Art ownership representation
- And much more!

## Deployment

The contract was successfully deployed to the **Monad Testnet**.

- **Network:** Monad Testnet (Chain ID: 10143)
- **Contract Address:** `0x070E169274ef7bBC766443783F77f20bc14EFbd5`
- **Monad Explorer Link:** [View on Monad Explorer](https://testnet.monadexplorer.com/address/0x070E169274ef7bBC766443783F77f20bc14EFbd5)

## How to Use

1. **Deploy the contract:**
   ```bash
   npx hardhat ignition deploy ignition/modules/MyNFT.ts --network monad
   ```
2. **Grant Minter Role (by admin):**
   ```javascript
   const [admin] = await ethers.getSigners();
   const myNFT = await ethers.getContract("MyNFT");
   const minterRole = await myNFT.MINTER_ROLE();
   await myNFT.connect(admin).grantRole(minterRole, "address_of_minter");
   ```
3. **Mint an NFT (by minter):**
   ```javascript
   const minter = await ethers.getSigner("address_of_minter");
   const myNFT = await ethers.getContract("MyNFT");
   await myNFT.connect(minter).safeMint("address_to_receive_nft");
   ```
