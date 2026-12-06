export const technicalNotes = [
  {
    id: "deterministic-triage-llm",
    title: "Deterministic Triage in Probabilistic AI",
    subtitle: "Constraining Medical Symptom Parsing with Pydantic & Zero-Temperature Schemas",
    date: "14.10.2026",
    readTime: "4 min read",
    category: "AI Systems",
    summary: "Large Language Models are inherently probabilistic, but clinical triage requires deterministic guarantees. Here is how we enforced strict schema bounds in NirogyaSathi without degrading reasoning.",
    content: `### The Problem: Hallucination in Clinical Triage
When deploying AI for initial healthcare triage, a single misplaced attribute or fabricated ICD code is dangerous. Raw generative text outputs frequently drift, hallucinate symptoms not reported by the patient, or miss urgent severity flags.

### Architectural Solution
In NirogyaSathi (Hacksagon 2026 Top 15 Finalist), we decoupled conversational ingestion from triage classification:
1. **Audio Ingestion & Sanitization**: Multilingual speech streams are normalized and converted into plain transcripts with confidence bounds.
2. **Strict Schema Grounding**: We use strict Pydantic models with constrained enums for 12 clinical symptom categories and 4 urgency tiers (Routine, Mild, Urgent, Emergency).
3. **Structured Tool Calling**: Rather than asking the LLM for freeform analysis, the model is only allowed to invoke a deterministic triage dispatcher function with strongly typed parameters.
4. **Fallback Heuristics**: If schema validation fails or confidence drops below 0.88, the system bypasses probabilistic inference and triggers hard-coded triage questionnaires.

### Takeaway
Treat generative models as extraction engines, not authoritative decision makers. Keep business and safety logic in deterministic code.`,
    tags: ["LLMs", "FastAPI", "Python", "Triage Systems"]
  },
  {
    id: "acid-transactions-mongodb",
    title: "Atomic Transactions on Document Stores",
    subtitle: "Preventing Inventory Race Conditions During High-Concurrency Checkout",
    date: "28.09.2026",
    readTime: "5 min read",
    category: "Databases",
    summary: "Document databases excel at read throughput, but multi-item e-commerce transactions risk dirty reads and inventory overselling. A walkthrough of session-level atomic transactions in MongoDB.",
    content: `### The Challenge: The Overselling Vulnerability
In a standard eCommerce flow, checking available stock (\`item.quantity > requested\`) and decrementing stock (\`item.quantity -= requested\`) across multiple items in a shopping cart is vulnerable to race conditions if two users purchase the last remaining unit concurrently.

### Mitigation via Multi-Document Sessions
In our Full-Stack E-Commerce & Inventory Management Suite, we implemented MongoDB Multi-Document Sessions with Write Concern \`majority\`:

\`\`\`javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  // 1. Atomic decrement with conditional check
  const updateResult = await Product.updateOne(
    { _id: productId, stock: { $gte: requestedQty } },
    { $inc: { stock: -requestedQty } },
    { session }
  );

  if (updateResult.modifiedCount === 0) {
    throw new Error("Insufficient inventory for concurrent order.");
  }

  // 2. Create order record within same session
  await Order.create([orderPayload], { session });

  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
\`\`\`

### Key Result
By combining atomic conditional operators (\`$inc\` with \`$gte\` filter) and session rollbacks, inventory inconsistency is mathematically eliminated under concurrent loads.`,
    tags: ["MongoDB", "ACID", "Concurrency", "Node.js"]
  },
  {
    id: "zero-downtime-creatokite",
    title: "Zero-Downtime Deployments for Live Web Platforms",
    subtitle: "Production Hardening, Cache Headers, and Asset Bundling Lessons from CreatoKite",
    date: "12.08.2026",
    readTime: "3 min read",
    category: "Web Infrastructure",
    summary: "Shipping creatokite.in to real paying clients meant learning the gap between a localhost demo and a reliable production application with automated caching and SSL.",
    content: `### The Reality of Shipping
Building a project on localhost is only 40% of software engineering. The remaining 60% is domain DNS propagation, SSL renewal automation, response compression, and cache invalidation.

### Key Practices Implemented for CreatoKite
- **Content-Hashed Bundles with Immutable Cache**: Static assets (\`.js\`, \`.css\`, \`.webp\`) are built with Vite content hashes and served with \`Cache-Control: public, max-age=31536000, immutable\`.
- **Zero-Cache HTML Entry**: \`index.html\` is served with \`Cache-Control: no-cache, no-store, must-revalidate\` so clients immediately pick up new deployments without stale chunk errors.
- **Automated Sitemap & Robots**: Dynamically generated sitemaps ensure Google and Bing index client portfolios within 48 hours of publishing.
- **Sub-80ms API Response**: Compressed payloads with Gzip/Brotli and optimized MongoDB compound indexes (\`{ userId: 1, createdAt: -1 }\`).`,
    tags: ["DevOps", "Vite", "Caching", "Production"]
  },
  {
    id: "memory-locality-cpp-dsa",
    title: "Memory Locality in C++ Graph Algorithms",
    subtitle: "Why Vector-Based Adjacency Outperforms Pointer Trees in Algorithmic Benchmarks",
    date: "19.07.2026",
    readTime: "4 min read",
    category: "Computer Science",
    summary: "Asymptotic complexity O(V + E) hides the massive impact of CPU L1/L2 cache misses. Why contiguous memory layouts dominate pointer-heavy graph models in modern C++.",
    content: `### Big-O Notation Ignores the Memory Hierarchy
Two algorithms with the identical asymptotic bound \`O(V + E)\` can differ in execution speed by a factor of 10x due to CPU cache lines (typically 64 bytes).

### Pointer Trees vs Contiguous Vectors
Pointer-based node structures allocate memory unpredictably across the heap, causing L1/L2 cache misses on almost every node traversal:

\`\`\`cpp
// High cache-miss rate (scattered heap nodes)
struct Node {
    int val;
    vector<Node*> neighbors; // pointers cause random dereferencing
};

// High cache-locality (flat array + contiguous vectors)
using Graph = vector<vector<int>>;
// All neighbor indices reside contiguously in memory buffers,
// allowing hardware prefetchers to predict upcoming memory blocks!
\`\`\`

### Takeaway
Always design data structures that respect hardware cache lines before prematurely optimizing algorithm logic. Contiguity beats cleverness.`,
    tags: ["C++", "DSA", "Performance", "Memory Hierarchy"]
  }
];
