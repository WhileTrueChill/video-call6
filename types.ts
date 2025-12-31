
export interface Persona {
  id: string;
  name: string;
  role: string;
  avatar: string;
  description: string;
  instruction: string;
  phoneNumber: string;
}

export interface CallState {
  isActive: boolean;
  isMuted: boolean;
  isCameraOff: boolean;
  status: 'idle' | 'calling' | 'connected' | 'ended';
  persona: Persona | null;
}

export enum VoiceName {
  Puck = 'Puck',
  Charon = 'Charon',
  Kore = 'Kore',
  Fenrir = 'Fenrir',
  Zephyr = 'Zephyr'
}
