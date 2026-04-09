export enum Status {
  Approved = 'Approved',
  Pending = 'Pending',
  Rejected = 'Rejected'
}

export interface Candidate {
  id: number;
  name: string;
  role: string;
  status: Status;
}
