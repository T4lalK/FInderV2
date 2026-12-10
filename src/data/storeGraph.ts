export interface Point {
  x: number;
  y: number;
}

export interface Node {
    id: string;
    x: number;
    y: number;
}

export interface Edge {
    from: string;
    to: string;
}

export const NODES: Node[] = [ 
    { id: "entrance", x: 58, y: 6 }, 
    { id: "checkout", x: 38, y: 15 }, 

    { id: "aisleNode6x40y", x: 6, y: 40 }, 
    { id: "aisleNode11x40y", x: 11, y: 40 }, 
    { id: "aisleNode17x40y", x: 17, y: 40 }, 
    { id: "aisleNode22x40y", x: 22, y: 40 }, 
    { id: "aisleNode26x40y", x: 26, y: 40 }, 
    { id: "aisleNode29x40y", x: 29, y: 40 }, 
    { id: "aisleNode32x40y", x: 32, y: 40 }, 
    { id: "aisleNode36x40y", x: 36, y: 40 }, 
    { id: "aisleNode42x40y", x: 42, y: 40 }, 

    { id: "aisleNode42x34y", x: 42, y: 34 }, 
    { id: "aisleNode55x34y", x: 55, y: 34 }, 
    { id: "aisleNode58x34y", x: 58, y: 34 }, 
    { id: "aisleNode64x34y", x: 64, y: 34 }, 

    { id: "aisleNode6x29y", x: 6, y: 29 }, 
    { id: "aisleNode11x29y", x: 11, y: 29 }, 
    { id: "aisleNode17x29y", x: 17, y: 29 }, 
    { id: "aisleNode22x29y", x: 22, y: 29 }, 
    { id: "aisleNode26x29y", x: 26, y: 29 }, 
    { id: "aisleNode29x29y", x: 29, y: 29 }, 
    { id: "aisleNode32x29y", x: 32, y: 29 }, 

    { id: "aisleNode42x28y", x: 42, y: 28 }, 
    { id: "aisleNode50x28y", x: 50, y: 28 }, 
    { id: "aisleNode55x28y", x: 55, y: 28 }, 
    { id: "aisleNode58x28y", x: 58, y: 28 }, 

    { id: "aisleNode64x27y", x: 64, y: 27 }, 

    { id: "aisleNode36x26y", x: 36, y: 26 }, 
    { id: "aisleNode42x26y", x: 42, y: 26 }, 

    { id: "aisleNode55x20y", x: 55, y: 20 }, 
    { id: "aisleNode58x20y", x: 58, y: 20 }, 
    { id: "aisleNode64x20y", x: 64, y: 20 }, 

    { id: "aisleNode6x19y", x: 6, y: 19 }, 
    { id: "aisleNode11x19y", x: 11, y: 19 }, 
    { id: "aisleNode17x19y", x: 17, y: 19 }, 
    { id: "aisleNode22x19y", x: 22, y: 19 }, 
    { id: "aisleNode26x19y", x: 26, y: 19 }, 
    { id: "aisleNode29x19y", x: 29, y: 19 }, 
    { id: "aisleNode32x19y", x: 32, y: 19 }, 
    { id: "aisleNode36x19y", x: 36, y: 19 }, 
    { id: "aisleNode38x19y", x: 38, y: 19 }, 
    { id: "aisleNode42x19y", x: 42, y: 19 }, 

    { id: "aisleNode29x15y", x: 29, y: 15 }, 

    { id: "aisleNode55x12y", x: 55, y: 12 }, 
    { id: "aisleNode58x12y", x: 58, y: 12 } 

 ];

 export const EDGES: Edge[] = [

  // Entrance and checkout
  { from: "entrance", to: "aisleNode58x12y" },
  { from: "checkout", to: "aisleNode38x19y" },
  { from: "checkout", to: "aisleNode29x15y" },

  // Row y=40
  { from: "aisleNode6x40y", to: "aisleNode11x40y" },
  { from: "aisleNode11x40y", to: "aisleNode17x40y" },
  { from: "aisleNode17x40y", to: "aisleNode22x40y" },
  { from: "aisleNode22x40y", to: "aisleNode26x40y" },
  { from: "aisleNode26x40y", to: "aisleNode29x40y" },
  { from: "aisleNode29x40y", to: "aisleNode32x40y" },
  { from: "aisleNode32x40y", to: "aisleNode36x40y" },
  { from: "aisleNode36x40y", to: "aisleNode42x40y" },

  // Row y=34
  { from: "aisleNode42x34y", to: "aisleNode55x34y" },
  { from: "aisleNode55x34y", to: "aisleNode58x34y" },
  { from: "aisleNode58x34y", to: "aisleNode64x34y" },

  // Row y=29
  { from: "aisleNode6x29y", to: "aisleNode11x29y" },
  { from: "aisleNode11x29y", to: "aisleNode17x29y" },
  { from: "aisleNode17x29y", to: "aisleNode22x29y" },
  { from: "aisleNode22x29y", to: "aisleNode26x29y" },
  { from: "aisleNode26x29y", to: "aisleNode29x29y" },
  { from: "aisleNode29x29y", to: "aisleNode32x29y" },

  // Row y=28
  { from: "aisleNode42x28y", to: "aisleNode50x28y" },
  { from: "aisleNode50x28y", to: "aisleNode55x28y" },
  { from: "aisleNode55x28y", to: "aisleNode58x28y" },

  // Row y=26
  { from: "aisleNode36x26y", to: "aisleNode42x26y" },

  // Row y=20
  { from: "aisleNode55x20y", to: "aisleNode58x20y" },
  { from: "aisleNode58x20y", to: "aisleNode64x20y" },

  // Row y=19
  { from: "aisleNode6x19y", to: "aisleNode11x19y" },
  { from: "aisleNode11x19y", to: "aisleNode17x19y" },
  { from: "aisleNode17x19y", to: "aisleNode22x19y" },
  { from: "aisleNode22x19y", to: "aisleNode26x19y" },
  { from: "aisleNode26x19y", to: "aisleNode29x19y" },
  { from: "aisleNode29x19y", to: "aisleNode32x19y" },
  { from: "aisleNode32x19y", to: "aisleNode36x19y" },
  { from: "aisleNode36x19y", to: "aisleNode38x19y" },
  { from: "aisleNode38x19y", to: "aisleNode42x19y" },

  // Row y=12
  { from: "aisleNode55x12y", to: "aisleNode58x12y" },

  // Column x=6
  { from: "aisleNode6x40y", to: "aisleNode6x29y" },
  { from: "aisleNode6x29y", to: "aisleNode6x19y" },

  // Column x=11
  { from: "aisleNode11x40y", to: "aisleNode11x29y" },
  { from: "aisleNode11x29y", to: "aisleNode11x19y" },

  // Column x=17
  { from: "aisleNode17x40y", to: "aisleNode17x29y" },
  { from: "aisleNode17x29y", to: "aisleNode17x19y" },

  // Column x=22
  { from: "aisleNode22x40y", to: "aisleNode22x29y" },
  { from: "aisleNode22x29y", to: "aisleNode22x19y" },

  // Column x=26
  { from: "aisleNode26x40y", to: "aisleNode26x29y" },
  { from: "aisleNode26x29y", to: "aisleNode26x19y" },

  // Column x=29
  { from: "aisleNode29x40y", to: "aisleNode29x29y" },
  { from: "aisleNode29x29y", to: "aisleNode29x19y" },
  { from: "aisleNode29x19y", to: "aisleNode29x15y" },

  // Column x=32
  { from: "aisleNode32x40y", to: "aisleNode32x29y" },
  { from: "aisleNode32x29y", to: "aisleNode32x19y" },

  // Column x=36
  { from: "aisleNode36x40y", to: "aisleNode36x26y" },
  { from: "aisleNode36x26y", to: "aisleNode36x19y" },

  // Column x=42
  { from: "aisleNode42x40y", to: "aisleNode42x34y" },
  { from: "aisleNode42x34y", to: "aisleNode42x28y" },
  { from: "aisleNode42x28y", to: "aisleNode42x26y" },
  { from: "aisleNode42x26y", to: "aisleNode42x19y" },

  // Column x=55
  { from: "aisleNode55x34y", to: "aisleNode55x28y" },
  { from: "aisleNode55x28y", to: "aisleNode55x20y" },
  { from: "aisleNode55x20y", to: "aisleNode55x12y" },

  // Column x=58
  { from: "aisleNode58x34y", to: "aisleNode58x28y" },
  { from: "aisleNode58x28y", to: "aisleNode58x20y" },
  { from: "aisleNode58x20y", to: "aisleNode58x12y" },

  // Column x=64
  { from: "aisleNode64x34y", to: "aisleNode64x27y" },
  { from: "aisleNode64x27y", to: "aisleNode64x20y" }
];

// HELPER FUNCTION
export function nodeById(id: string): Node {

    const node = NODES.find(
        node => node.id === id
    );

    if (!node) {
        throw new Error(`Node ${id} not found`);
    }

    return node;
}