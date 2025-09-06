import { create } from "zustand"
import { persist } from "zustand/middleware"

const useStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      userType: null, // 'citizen' or 'politician'
      publicKey: null,
      privateKey: null,
      isLoggedIn: false,

      // Blockchain data
      blockchain: [
        {
          header: {
            noOfTransactions: 0,
            prevHash: "0000000000000000000000000000000000000000000000000000000000000000",
            nounce: 0,
          },
          data: {
            transactions: [],
          },
          hash: "4b64cb03c0147b1c3c282e012a5c13f8f7be9bd595bcded6b3c89a1a01e929c0",
        },
        {
          header: {
            noOfTransactions: 2,
            prevHash: "4b64cb03c0147b1c3c282e012a5c13f8f7be9bd595bcded6b3c89a1a01e929c0",
            nounce: 0,
          },
          data: {
            transactions: [
              {
                id: "confirmed_tx_1",
                sender: "ajit",
                receiver: "someone",
                amount: 200,
                timestamp: "2025-07-05T22:18:29.792Z",
                signature: "67a93968e168cf3d33f7cdee6196cc43ea3b326c2b7e96c2fb7385edbcf0cb00",
              },
            ],
          },
          hash: "1a8286d2e74e1c09fd6f09a4db21f19942f06e796acf753ca7bad56c583085c5",
        },
      ],

      // Witness data
      witnessData: {
        approverCitizen: 5500,
        txPool: {
          transactions: [
            {
              id: "NOT_confirmed_tx_2",
              sender: "ajit",
              receiver: "someone",
              amount: 100,
              timestamp: "2025-07-05T22:19:10.039Z",
              signature: "3a24ddefa48ab2557a6482be3509737d32820943ee30c072a53625ae21e262d5",
            },
          ],
        },
        witnessesOfEachTransactions: {
          "confirmed_tx_1:ajit:someone:200": [
            {
              signature: "ded16b0b767325a7ba270e09ef005c4b2563cb697450c95c80b1421452dea348",
              citizen: 5507,
            },
            {
              signature: "9009207e265cca00bab5c2eafa95921a1af001ab2a0f3ec4006802264bbedfe0",
              citizen: 5500,
            },
            {
              signature: "8610100ccd296a565c278c568ee788f4c0ce337bbadd910471ef80f09cd9fa27",
              citizen: 5501,
            },
            {
              signature: "553aa19b6cedd16433464635dcde930d0654d20cc07b3c120a56059aadfa3d35",
              citizen: 5504,
            },
          ],
          "NOT_confirmed_tx_2:ajit:someone:100": [
            {
              signature: "5663f239b4eab45b239bbb01c96acd209369b13a28d1a792391ac30825e514c1",
              citizen: 5500,
            },
          ],
        },
        signature: null,
      },

      // Block proposals
      blockProposals: [
        {
          header: {
            noOfTransactions: 1,
            prevHash: "1a8286d2e74e1c09fd6f09a4db21f19942f06e796acf753ca7bad56c583085c5",
            nounce: 0,
          },
          data: {
            transactions: [
              {
                id: "confirmed_tx_2",
                sender: "ajit",
                receiver: "someone",
                amount: 100,
                timestamp: "2025-07-05T22:19:10.039Z",
                signature: "3a24ddefa48ab2557a6482be3509737d32820943ee30c072a53625ae21e262d5",
              },
            ],
          },
          hash: "proposed_hash_123",
        },
      ],

      // Actions
      login: (userType, publicKey, privateKey) =>
        set({
          userType,
          publicKey,
          privateKey,
          isLoggedIn: true,
          user: { type: userType, publicKey },
        }),

      logout: () =>
        set({
          user: null,
          userType: null,
          publicKey: null,
          privateKey: null,
          isLoggedIn: false,
        }),

      // New actions for API integration
      setBlockchain: (blockchain) => set({ blockchain }),

      setWitnessData: (witnessData) => set({ witnessData }),

      setBlockProposals: (blockProposals) => set({ blockProposals }),

      addTransaction: (transaction) =>
        set((state) => ({
          witnessData: {
            ...state.witnessData,
            txPool: {
              transactions: [...state.witnessData.txPool.transactions, transaction],
            },
          },
        })),

      addBlockProposal: (block) =>
        set((state) => ({
          blockProposals: [...state.blockProposals, block],
        })),

      updateBlockchainData: (data) =>
        set((state) => ({
          ...state,
          ...data,
        })),
    }),
    {
      name: "blockchain-storage",
    },
  ),
)

export default useStore
