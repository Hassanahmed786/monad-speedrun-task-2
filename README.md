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

The contract was successfully compiled and deployed using the Remix IDE.

**Due to the instability of the public Monad testnet at the time of deployment, the contract was deployed to the Remix Virtual Machine (VM) for verification.**

- **Contract Address (Remix VM):** `0xd9145CCE52D386f254917e481eB44e9943F39138`
- **Monad Explorer Link:** N/A (Address is on a local Remix VM, not the public testnet)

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
