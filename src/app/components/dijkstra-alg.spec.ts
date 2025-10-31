import { TestBed } from '@angular/core/testing';

import { DijkstraAlg } from './dijkstra-alg';

describe('DijkstraAlg', () => {
  let service: DijkstraAlg;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DijkstraAlg);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
