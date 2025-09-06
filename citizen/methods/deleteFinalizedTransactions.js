import { TxPoolClass } from "../../tx_pool/txPoolClass.js";
import { Transaction } from "../../blockchain/classes/transactions.js";
import { WitnessListOfTxPool } from "../../witness_list/witnessListClass.js";
export function deleteFinalizedTransactions(txPool, finalizedTransactions) {
  if (
    !Array.isArray(finalizedTransactions) ||
    finalizedTransactions.length === 0
  ) {
    throw new Error("No finalized transactions to delete");
  }
  if (!(txPool instanceof TxPoolClass)) {
    throw new Error("Invalid transaction pool instance");
  }

  finalizedTransactions.forEach((txId) => {
    try {
      txPool.removeTransaction(txId);
    } catch (error) {
      console.error(`Error deleting transaction ${txId}:`, error.message);
    }
  });

  return txPool.getAllTransactions(); // Return the updated transaction pool
}

export function deleteFinalizedTransactionsFromBlock(myWitnessList, block) {
  if (!myWitnessList || !block || !block.data.transactions) {
    throw new Error("Invalid witness list or block data");
  }

  const finalizedTransactions = block.data.transactions.map((tx) => {
    if (!(tx instanceof Transaction)) {
      tx = new Transaction(
        tx.id,
        tx.sender,
        tx.receiver,
        tx.amount,
        tx.signature,
        tx.timestamp
      );
    }
    return tx.getTransactionId();
  });

  try {
    return deleteFinalizedTransactions(
      myWitnessList.txPool,
      finalizedTransactions
    );
  } catch (error) {
    console.error(
      "Error deleting finalized transactions from block:",
      error.message
    );
    throw error; // Re-throw the error for further handling
  }
}
