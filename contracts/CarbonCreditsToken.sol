// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/// @title Carbon Credits Token
/// @notice ERC20 token representing carbon credits that can be bought, sold, and burned to offset emissions
/// @dev Implements ERC20 with additional features for carbon credit management
contract CarbonCreditsToken is ERC20, ERC20Burnable, Pausable, Ownable, ERC20Permit {
    // Carbon credit metadata
    struct CarbonCredit {
        uint256 projectId;
        string projectName;
        string methodology;
        uint256 vintage; // Year of carbon sequestration
        string location;
        bool verified;
        uint256 timestamp;
    }

    // Events
    event CarbonCreditsMinted(address indexed to, uint256 amount, uint256 projectId);
    event CarbonCreditsRetired(address indexed from, uint256 amount, string reason);
    event ProjectVerified(uint256 indexed projectId, address indexed verifier);
    event CarbonOffsetPurchased(address indexed buyer, uint256 amount, uint256 cost);

    // State variables
    mapping(uint256 => CarbonCredit) public carbonProjects;
    mapping(address => bool) public verifiers;
    mapping(address => uint256) public totalOffsetsRetired;
    
    uint256 public nextProjectId = 1;
    uint256 public totalCreditsRetired;
    uint256 public currentPrice = 10 * 10**18; // 10 tokens per credit (in wei)

    // Modifiers
    modifier onlyVerifier() {
        require(verifiers[msg.sender] || msg.sender == owner(), "Not authorized verifier");
        _;
    }

    constructor(
        string memory name,
        string memory symbol,
        address initialOwner
    ) ERC20(name, symbol) Ownable() ERC20Permit(name) {
        _transferOwnership(initialOwner);
        verifiers[initialOwner] = true;
    }

    /// @notice Pause all token transfers
    function pause() public onlyOwner {
        _pause();
    }

    /// @notice Unpause all token transfers  
    function unpause() public onlyOwner {
        _unpause();
    }

    /// @notice Add a new verifier
    /// @param verifier Address to add as verifier
    function addVerifier(address verifier) public onlyOwner {
        verifiers[verifier] = true;
    }

    /// @notice Remove a verifier
    /// @param verifier Address to remove as verifier
    function removeVerifier(address verifier) public onlyOwner {
        verifiers[verifier] = false;
    }

    /// @notice Create a new carbon credit project
    /// @param projectName Name of the carbon project
    /// @param methodology Carbon methodology used
    /// @param vintage Year of carbon sequestration
    /// @param location Project location
    /// @return projectId The ID of the created project
    function createProject(
        string memory projectName,
        string memory methodology,
        uint256 vintage,
        string memory location
    ) public onlyVerifier returns (uint256) {
        uint256 projectId = nextProjectId++;
        
        carbonProjects[projectId] = CarbonCredit({
            projectId: projectId,
            projectName: projectName,
            methodology: methodology,
            vintage: vintage,
            location: location,
            verified: false,
            timestamp: block.timestamp
        });

        return projectId;
    }

    /// @notice Verify a carbon project
    /// @param projectId ID of the project to verify
    function verifyProject(uint256 projectId) public onlyVerifier {
        require(projectId < nextProjectId, "Project does not exist");
        carbonProjects[projectId].verified = true;
        emit ProjectVerified(projectId, msg.sender);
    }

    /// @notice Mint carbon credits for a verified project
    /// @param to Address to mint credits to
    /// @param amount Amount of credits to mint
    /// @param projectId ID of the carbon project
    function mintCarbonCredits(
        address to,
        uint256 amount,
        uint256 projectId
    ) public onlyVerifier {
        require(projectId < nextProjectId, "Project does not exist");
        require(carbonProjects[projectId].verified, "Project not verified");
        
        _mint(to, amount);
        emit CarbonCreditsMinted(to, amount, projectId);
    }

    /// @notice Retire (burn) carbon credits to offset emissions
    /// @param amount Amount of credits to retire
    /// @param reason Reason for retirement (e.g., "Flight offset", "Company carbon neutral")
    function retireCredits(uint256 amount, string memory reason) public {
        require(balanceOf(msg.sender) >= amount, "Insufficient balance");
        
        _burn(msg.sender, amount);
        totalOffsetsRetired[msg.sender] += amount;
        totalCreditsRetired += amount;
        
        emit CarbonCreditsRetired(msg.sender, amount, reason);
    }

    /// @notice Purchase carbon credits with ETH and automatically retire them
    /// @param reason Reason for the offset
    function purchaseAndRetireCredits(string memory reason) public payable {
        require(msg.value > 0, "Must send ETH");
        
        uint256 creditsAmount = (msg.value * 10**18) / currentPrice;
        require(creditsAmount > 0, "Amount too small");
        
        // Mint and immediately burn the credits
        _mint(address(this), creditsAmount);
        _burn(address(this), creditsAmount);
        
        totalOffsetsRetired[msg.sender] += creditsAmount;
        totalCreditsRetired += creditsAmount;
        
        emit CarbonOffsetPurchased(msg.sender, creditsAmount, msg.value);
        emit CarbonCreditsRetired(msg.sender, creditsAmount, reason);
    }

    /// @notice Update the price of carbon credits
    /// @param newPrice New price per credit in wei
    function updatePrice(uint256 newPrice) public onlyOwner {
        require(newPrice > 0, "Price must be greater than 0");
        currentPrice = newPrice;
    }

    /// @notice Withdraw ETH from contract
    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = payable(owner()).call{value: balance}("");
        require(success, "Withdrawal failed");
    }

    /// @notice Get project details
    /// @param projectId ID of the project
    /// @return CarbonCredit struct with project details
    function getProject(uint256 projectId) public view returns (CarbonCredit memory) {
        require(projectId < nextProjectId, "Project does not exist");
        return carbonProjects[projectId];
    }

    /// @notice Get total offsets retired by an address
    /// @param account Address to check
    /// @return Total amount of credits retired
    function getOffsetsRetired(address account) public view returns (uint256) {
        return totalOffsetsRetired[account];
    }

    /// @notice Calculate cost for a given amount of credits
    /// @param amount Amount of credits
    /// @return Cost in wei
    function calculateCost(uint256 amount) public view returns (uint256) {
        return (amount * currentPrice) / 10**18;
    }

    // Override required by Solidity
    function _beforeTokenTransfer(address from, address to, uint256 amount)
        internal
        whenNotPaused
        override
    {
        super._beforeTokenTransfer(from, to, amount);
    }
}
