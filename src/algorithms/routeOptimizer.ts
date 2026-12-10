import type { Section } from "../data/storeData";
import { dijkstra } from "./dijkstra";
import { nodeById } from "../data/storeGraph";

// HELPER FUNCTIONS

function getAccessNode(
    section: Section
): string {

    return section.accessNode[0];

}

export function findOptimalRoute(
    productSec: Section[]
): {
    path: string[];
    stops: string[];
} {
    const sections = productSec;
    const path: string[] = [];

    const stops: string[] = [];

    let currentNode = "entrance";

    for (const section of sections) {

        const targetNode =
            getAccessNode(section);

        stops.push(targetNode);

        const subRoute =
            dijkstra(
                currentNode,
                targetNode
            );

        if (path.length === 0) {

            path.push(...subRoute);

        }
        else {

            path.push(
                ...subRoute.slice(1)
            );

        }

        currentNode =
            targetNode;

    }

    const checkoutRoute =
        dijkstra(
            currentNode,
            "checkout"
        );

    path.push(
        ...checkoutRoute.slice(1)
    );

    return {
        path,
        stops
    };

}

// ONE STOP AT A TIME
/** Walking length of a path, measured the same way as in dijkstra. */
function pathLength(path: string[]): number {
    let total = 0;
    for (let i = 1; i < path.length; i++) {
        const a = nodeById(path[i - 1]);
        const b = nodeById(path[i]);
        total += Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    }
    return total;
}

/**
 * The nearest section to walk to from the node `from`, and the path there.
 * When no sections are left, the path goes to the checkout and section is null.
 */
export function nextStop(
    from: string,
    sections: Section[]
): {
    section: Section | null;
    path: string[];
} {
    let best: { section: Section; path: string[]; length: number } | null = null;

    for (const section of sections) {
        const path = dijkstra(from, section.accessNode[0]);
        if (path.length === 0) {
            continue;
        }
        const length = pathLength(path);
        if (best === null || length < best.length) {
            best = { section, path, length };
        }
    }

    if (best !== null) {
        return { section: best.section, path: best.path };
    }
    return { section: null, path: dijkstra(from, "checkout") };
}
