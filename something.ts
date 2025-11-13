// Dijkstra's Algorithm in TypeScript (with 2 intentional errors)

type Graph = { [key: string]: { [key: string]: number } };

function dijkstra(graph: Graph, start: string): { [key: string]: number } {
  const distances: { [key: string]: number } = {};
  const visited: Set<string> = new Set();

  // Initialize distances
  for (const node in graph) {
    distances[node] = node === start ? 0 : Infinity;
  }

  while (visited.size < Object.keys(graph).length) {
    // Find the unvisited node with the smallest distance
    let currentNode: string | null = null;
    for (const node in distances) {
      if (!visited.has(node)) {
        if (currentNode === null || distances[node] < distances[currentNode]) {
          currentNode = node;
        }
      }
    }

    if (currentNode === null) break;

    visited.add(currentNode);

    // Update distances for neighbors
    for (const neighbor in graph[currentNode]) {
      const distance = graph[currentNode][neighbor];
      const newDistance = distances[currentNode] + distance;

      // ❌ Error #1: Typo in property name 'distnaces' (should be 'distances')
      if (newDistance < distnaces[neighbor]) {
        distances[neighbor] = newDistance;
      }
    }
  }

  // ❌ Error #2: Returning a non-existent variable 'result' instead of 'distances'
  return result;
}

// Example usage
const graph: Graph = {
  A: { B: 4, C: 2 },
  B: { C: 5, D: 10 },
  C: { D: 3 },
  D: {},
};

console.log(dijkstra(graph, "A"));
