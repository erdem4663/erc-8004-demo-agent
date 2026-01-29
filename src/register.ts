import 'dotenv/config';
import { SDK } from 'agent0-sdk';

// Agent configuration
const AGENT_CONFIG = {
  name: '8004-demo-agent',
  description: 'A demo agent to showcase 8004 registration best practices',
  image: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Ethereum_Logo.png',
  a2aEndpoint: 'https://8004-demo-agent.example.com/.well-known/agent-card.json',
  mcpEndpoint: 'https://8004-demo-agent.example.com/mcp',
};

async function main() {
  const privateKey = process.env.PRIVATE_KEY;
  if (!privateKey) throw new Error('PRIVATE_KEY not set in .env');

  const pinataJwt = process.env.PINATA_JWT;
  if (!pinataJwt) throw new Error('PINATA_JWT not set in .env');

  const rpcUrl = process.env.RPC_URL || 'https://ethereum-sepolia-rpc.publicnode.com';

  console.log('🔧 Initializing Agent0 SDK...');
  const sdk = new SDK({
    chainId: 11155111,
    rpcUrl,
    signer: privateKey,
    ipfs: 'pinata',
    pinataJwt,
  });

  // 🚀 Agent oluştur
  console.log('📝 Creating agent...');
  const agent = sdk.createAgent(
    AGENT_CONFIG.name,
    AGENT_CONFIG.description,
    AGENT_CONFIG.image
  );

  // Endpoint ayarları
  console.log('🔗 Setting A2A endpoint...');
  await agent.setA2A(AGENT_CONFIG.a2aEndpoint);
  console.log('🔗 Setting MCP endpoint...');
  await agent.setMCP(AGENT_CONFIG.mcpEndpoint);

  console.log('🔐 Setting trust models...');
  agent.setTrust(true, true, true);

  agent.setActive(false);
  agent.setX402Support(false);

  // Metadata upload ve on-chain register
  console.log('⛓️ Registering agent on Ethereum Sepolia...');
  await agent.registerIPFS(); // burada agent tanımlı, çalışacak

  // Sonuçları yazdır
  console.log('');
  console.log('✅ Agent registered successfully!');
  console.log('');
  console.log('🆔 Agent ID:', agent.id);
  console.log('📄 Agent URI:', agent.uri);
  console.log('');
  console.log('🌐 View your agent on 8004scan:');
  console.log(`   https://www.8004scan.io/agents/sepolia/${agent.id}`);
  console.log('');
  console.log('📋 Next steps:');
  console.log('   1. Update AGENT_CONFIG endpoints with your production URLs');
  console.log('   2. Run `npm run start:a2a` to start your A2A server');
  console.log('   3. Deploy your agent to a public URL');
}

main().catch((error) => {
  console.error('❌ Registration failed:', error.message || error);
  process.exit(1);
});
