import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DijkstraAlg } from '../dijkstra-alg';

export interface NodeConnect{
  from : number,
  to:number,
  weight:number,
  show:boolean
}

@Component({
  selector: 'app-main-page',
  imports: [FormsModule],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
  standalone:true,
  providers:[DijkstraAlg]
})
export class MainPage {  
  constructor(private dijkstraSvc: DijkstraAlg){}

  from : number = 0;
  to:number = 0;
  weight:number = 0;

  start:number=0;
  end:number=0;

  orientedNotNoriented:boolean=true;

  NorientedActive:string='#AAAAAA';
  orientedActive:string='#FFFFFF';

  resultingPath:number[]=[];


  /*edges : NodeConnect[]=[
  { from: 1, to: 2, weight: 2, show:true },
  { from: 1, to: 3, weight: 5, show:true },
  { from: 2, to: 3, weight: 1, show:true },
  { from: 2, to: 4, weight: 2, show:true },
  { from: 3, to: 4, weight: 3, show:true },
  { from: 3, to: 5, weight: 1, show:true },
  { from: 4, to: 5, weight: 2, show:true },
  { from: 4, to: 6, weight: 1, show:true },
  { from: 5, to: 6, weight: 2, show:true }
  ];*/

  edges:NodeConnect[]=[
    {from:9, to:1, weight:14, show:true},
    {from:9, to:2, weight:7, show:true},
    {from:9, to:3, weight:9, show:true},
    {from:1, to:4, weight:10, show:true},
    {from:1, to:7, weight:12, show:true},
    {from:2, to:10, weight:10, show:true},
    {from:3, to:1, weight:9, show:true},
    {from:3, to:5, weight:14, show:true},
    {from:4, to:6, weight:5, show:true},
    {from:5, to:2, weight:11, show:true},
    {from:5, to:6, weight:4, show:true},
    {from:6, to:8, weight:10, show:true},
    {from:7, to:2, weight:10, show:true},
    {from:7, to:8, weight:7, show:true},
    {from:7, to:10, weight:4, show:true},
    {from:8, to:10, weight:5, show:true}
  ];

  /*vertices:Set<number> = new Set<number>([1, 2, 3, 4, 5, 6]);*/

  vertices:Set<number> = new Set<number>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  path:number[]=[];
  pathString:string='';

  i = 0;

  composePathString(){
    this.pathString='';
    for(this.i=0; this.i<this.path.length-1; this.i++){
      this.pathString = this.pathString.concat((this.path[this.i] as unknown as string)).concat('\u{2192}');
    }
    this.pathString=this.pathString.concat((this.path[this.path.length-1])as unknown as string);
  }

  calculatePath(){
    
    this.path=this.dijkstraSvc.dijkstraCalc(this.start, this.end, this.edges, Array.from(this.vertices));
    this.composePathString();
  }

  switchGraphType(val:boolean){
    if(this.edges.length>0){
      return;
    }
    if (val){
      this.orientedNotNoriented = true;
      this.NorientedActive = '#FFFFFF';
      this.orientedActive = '#AAAAAA';
    }
    if (!val){
      this.orientedNotNoriented = false;
      this.orientedActive = '#FFFFFF';
      this.NorientedActive = '#AAAAAA';
    }
  }


  submitVertex(){
    const vertex : NodeConnect = {from:this.from, to:this.to, weight:this.weight, show:true};
    if (!this.orientedNotNoriented){
      const exists = this.edges.some(
      element => (element.from === vertex.from && element.to === vertex.to)||
      (element.to === vertex.from && element.from === vertex.to)
      );

        if (!exists) {
          this.edges.push(vertex);
          this.edges.push({from:vertex.to, to:vertex.from, weight:vertex.weight, show:false});
        }
    }
    if (this.orientedNotNoriented){
      const exists = this.edges.some(
      element => element.from === vertex.from && element.to === vertex.to
      );

      if (!exists) {
        this.edges.push(vertex);
      }
    }
    this.vertices.add(vertex.from);
    this.vertices.add(vertex.to);
    console.log(this.edges);
  }

  delNode(idx:number){
    const deletedEdge : NodeConnect[] = this.edges.splice(idx, this.orientedNotNoriented?1:2);
    
    const deletionCandidates:Set<number> = new Set<number>;

    deletedEdge.forEach(e => {
      deletionCandidates.add(e.from);
      deletionCandidates.add(e.to);
    });

    this.edges.forEach(e => {
      if(deletionCandidates.has(e.from)){deletionCandidates.delete(e.from)}
      if(deletionCandidates.has(e.to)){deletionCandidates.delete(e.to)}
    });

    deletionCandidates.forEach(e => {
      this.vertices.delete(e);
    });

    console.log(this.vertices);
    
  }

  nukeList(){
    this.edges=[];
    this.vertices=new Set<number>;
  }
}
