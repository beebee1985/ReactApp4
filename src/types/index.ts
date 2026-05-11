/** A single item that users can vote on */
export interface VotableItem {
  id: string;
  name: string;
  category: string;
  votes: number;
  /** Whether the current user has voted for this item */
  userVoted: boolean;
}

export interface VoteState {
  items: VotableItem[];
}

export type VoteAction =
  | { type: 'VOTE'; id: string }
  | { type: 'UNVOTE'; id: string }
  | { type: 'RESET_ALL' };
