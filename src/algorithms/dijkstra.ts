import { NODES, EDGES, nodeById } from "../data/storeGraph";
import type { Node } from "../data/storeGraph";

function edgeDistance(
    nodeA: Node,
    nodeB: Node
): number {

    return (
        Math.abs(nodeA.x - nodeB.x)
        +
        Math.abs(nodeA.y - nodeB.y)
    );
}

function buildGraph(): Record<string, string[]> {

    const graph: Record<string, string[]> = {};

    for (const edge of EDGES) {

        if (!graph[edge.from]) {
            graph[edge.from] = [];
        }

        if (!graph[edge.to]) {
            graph[edge.to] = [];
        }

        graph[edge.from].push(edge.to);
        graph[edge.to].push(edge.from);
    }

    for (const node of NODES) {

        if (!graph[node.id]) {
            graph[node.id] = [];
        }
    }

    return graph;
}
export function dijkstra(
    start: string,
    goal: string
): string[] {

    if (!NODES.some((n) => n.id === start) || !NODES.some((n) => n.id === goal)) {
  return [];
}

    if (start === goal) {
        return [start];
    }

    const graph = buildGraph();

    const distances: Record<string, number> = {};
    const previous: Record<string, string | null> = {};

    const unvisited = new Set<string>();

    for (const node of NODES) {

        distances[node.id] = Infinity;

        previous[node.id] = null;

        unvisited.add(node.id);
    }

    distances[start] = 0;

    while (unvisited.size > 0) {

        let current: string | null = null;

        let smallestDistance = Infinity;

        for (const nodeId of unvisited) {

            if (distances[nodeId] < smallestDistance) {

                smallestDistance = distances[nodeId];
                current = nodeId;

            }
        }

        if (current === null) {
            break;
        }

        if (current === goal) {
            break;
        }

        unvisited.delete(current);

        for (const neighbor of graph[current]) {

            if (!unvisited.has(neighbor)) {
                continue;
            }

            const weight = edgeDistance(
                nodeById(current),
                nodeById(neighbor)
            );

            const candidateDistance =
                distances[current] + weight;

            if (
                candidateDistance <
                distances[neighbor]
            ) {

                distances[neighbor] =
                    candidateDistance;

                previous[neighbor] =
                    current;

            }
        }
    }
    
    if (distances[goal] === Infinity) {
    return [];
}
    const path: string[] = [];

    let currentNode: string | null = goal;

    while (currentNode !== null) {

        path.unshift(currentNode);

        currentNode =
            previous[currentNode];

    }

    return path;
}