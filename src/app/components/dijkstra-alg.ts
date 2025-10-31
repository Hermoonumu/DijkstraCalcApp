import { Injectable } from '@angular/core';
import { NodeConnect } from './main-page/main-page';

@Injectable({
  providedIn: 'root',
})
export class DijkstraAlg {
  /*dijkstraCalc( start:number, end:number, edges:NodeConnect[], nodes:number[]):number[]{


    const currentNode: number=start;
    const visited: boolean[] = new Array(nodes.length).fill(false);
    const timesToReach: number[] = new Array(nodes.length).fill(Infinity);
    const prevNodes: number[] = new Array(nodes.length).fill(-1);

    timesToReach[start-1]=0;

    while(true){
      edges.forEach(node => {
        if (node.from-1==currentNode){
          if(node.weight+timesToReach[currentNode-1]<timesToReach[node.to-1]){
            timesToReach[node.to]=node.weight;
          }
        }


      });
    }
    

    return [];
  }*/

  dijkstraCalc(start: number, end: number, edges: NodeConnect[], nodes: number[]): number[] {
    
    // Validate inputs
    if (!nodes || nodes.length === 0) return [];
    if (!nodes.includes(start) || !nodes.includes(end)) return [];

    // Map node id -> index (0..n-1) for array indexing
    const ids = nodes.slice();
    const idToIndex = new Map<number, number>();
    ids.forEach((id, i) => idToIndex.set(id, i));
    const n = ids.length;

    // Build adjacency list keyed by node id
    const adj = new Map<number, Array<{ to: number; weight: number }>>();
    for (const e of edges) {
      if (!adj.has(e.from)) adj.set(e.from, []);
      adj.get(e.from)!.push({ to: e.to, weight: e.weight });
    }

    // Arrays sized by number of nodes
    const visited = new Array<boolean>(n).fill(false);
    const dist = new Array<number>(n).fill(Infinity);
    const prev = new Array<number>(n).fill(-1); // store previous node id (or -1)

    // Initialize
    const startIndex = idToIndex.get(start)!;
    dist[startIndex] = 0;

    console.log('wtf')

    while (true) {
      // pick unvisited node with smallest dist
      let uIndex = -1;
      let best = Infinity;
      for (let i = 0; i < n; i++) {
        if (!visited[i] && dist[i] < best) {
          best = dist[i];
          uIndex = i;
        }
      }

      console.log(uIndex);

      // no reachable unvisited nodes remain
      if (uIndex === -1 || best === Infinity) break;

      const uId = ids[uIndex];
      visited[uIndex] = true;

      // optional early exit if we reached end
      if (uId === end) break;

      // relax neighbors of u
      for (const edge of adj.get(uId) || []) {
        const vIndex = idToIndex.get(edge.to);
        if (vIndex === undefined) continue; // skip edges to unknown nodes
        if (visited[vIndex]) continue;
        const newDist = dist[uIndex] + edge.weight;
        if (newDist < dist[vIndex]) {
          dist[vIndex] = newDist;
          prev[vIndex] = uId; // store previous as node id
        }
      }
    }

    // Reconstruct path from end -> start using prev[]
    const endIndex = idToIndex.get(end)!;
    if (dist[endIndex] === Infinity) return []; // unreachable

    const pathRev: number[] = [];
    let curId = end;
    while (true) {
      pathRev.push(curId);
      if (curId === start) break;
      const curIndex = idToIndex.get(curId)!;
      const p = prev[curIndex];
      if (p === -1) return []; // something went wrong or start wasn't reached
      curId = p;
    }
    console.log(pathRev);
    return pathRev.reverse();
  }
}
