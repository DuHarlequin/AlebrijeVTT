import { create } from 'zustand';

interface DiceConfig {
  color: string;
  metalness: number;
  roughness: number;
  emissive: string;
}

interface GameState {
  chatMessages: any[];
  diceResults: any[];
  inventory: any[];
  inventoryWeight: number;
  
  // Hub State
  activeHubTab: '3d' | '2d' | 'character' | 'dice';
  setActiveHubTab: (tab: '3d' | '2d' | 'character' | 'dice') => void;
  
  // Character State
  characterName: string;
  characterClass: string;
  characterAlignment: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  armor: number;
  updateCharacter: (attrs: Partial<{ name: string, class: string, alignment: string, hp: number, mp: number, armor: number }>) => void;

  // Dice Customizer State
  diceConfig: DiceConfig;
  updateDiceConfig: (config: Partial<DiceConfig>) => void;

  // Sincronización de Coordenadas (Mesa 2D y 3D)
  tokenPosition: { x: number, y: number };
  setTokenPosition: (pos: { x: number, y: number }) => void;

  addMessage: (msg: any) => void;
  addDiceResult: (result: any) => void;
  addItem: (item: any) => void;
  calculateWeight: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  chatMessages: [
    { sender: 'Dungeon Master', time: '20:34', text: 'El Acechador de las Agujas emerge de la Niebla Permanente. ¡Tiren iniciativa!' }
  ],
  diceResults: [],
  inventory: [],
  inventoryWeight: 0,
  
  activeHubTab: '3d',
  setActiveHubTab: (activeHubTab) => set({ activeHubTab }),

  characterName: 'Héroe del Limbo',
  characterClass: 'Mago rúnico',
  characterAlignment: 'Caótico Bueno',
  hp: 45,
  maxHp: 50,
  mp: 12,
  maxMp: 20,
  armor: 16,
  
  updateCharacter: (attrs) => set((state) => ({
    characterName: attrs.name !== undefined ? attrs.name : state.characterName,
    characterClass: attrs.class !== undefined ? attrs.class : state.characterClass,
    characterAlignment: attrs.alignment !== undefined ? attrs.alignment : state.characterAlignment,
    hp: attrs.hp !== undefined ? attrs.hp : state.hp,
    mp: attrs.mp !== undefined ? attrs.mp : state.mp,
    armor: attrs.armor !== undefined ? attrs.armor : state.armor,
  })),

  diceConfig: {
    color: '#d4af37',
    metalness: 0.8,
    roughness: 0.2,
    emissive: '#000000'
  },
  updateDiceConfig: (config) => set((state) => ({
    diceConfig: { ...state.diceConfig, ...config }
  })),

  tokenPosition: { x: 0, y: 0 },
  setTokenPosition: (tokenPosition) => set({ tokenPosition }),

  addMessage: (msg) => set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
  
  addDiceResult: (result) => set((state) => ({ diceResults: [...state.diceResults, result] })),
  
  addItem: (item) => {
    set((state) => ({ inventory: [...state.inventory, item] }));
    get().calculateWeight();
  },
  
  calculateWeight: () => {
    const { inventory } = get();
    let weight = 0;
    inventory.forEach(item => {
      if (item.id === 'gold') {
        weight += item.quantity / 50.0;
      } else {
        weight += item.mass * item.quantity;
      }
    });
    set({ inventoryWeight: weight });
  }
}));
