# PatchedRevenueTransactionRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tags** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**externalId** | **string** |  | [optional] [default to undefined]
**clientExternalId** | **string** |  | [optional] [default to undefined]
**contractExternalId** | **string** |  | [optional] [default to undefined]
**contractSubscriptionExternalId** | **string** |  | [optional] [default to undefined]
**productExternalId** | **string** |  | [optional] [default to undefined]
**accountingPeriod** | **string** |  | [optional] [default to undefined]
**transactionDate** | **string** |  | [optional] [default to undefined]
**transactionEndDate** | **string** |  | [optional] [default to undefined]
**scheduledInvoiceDate** | **string** |  | [optional] [default to undefined]
**billedAmount** | **number** | Amount to invoice for this period when it differs from the recognized amount, as it does once catch-up moves revenue between periods. Null means invoice the recognized amount. | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**recognized** | **number** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**quantity** | **number** |  | [optional] [default to undefined]
**rate** | **number** |  | [optional] [default to undefined]
**discount** | **number** |  | [optional] [default to undefined]
**refunds** | **number** |  | [optional] [default to undefined]
**processingFees** | **number** |  | [optional] [default to undefined]
**platformFees** | **number** |  | [optional] [default to undefined]
**transfers** | **number** |  | [optional] [default to undefined]
**tax** | **number** |  | [optional] [default to undefined]
**balanceAdjustment** | **number** | Invoice starting balance or other balance adjustments (e.g., previous balance applied to this transaction) | [optional] [default to undefined]
**mrr** | **number** |  | [optional] [default to undefined]
**renewall** | **boolean** |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**isMigrationInvoiced** | **boolean** | Marked as invoiced during migration. Does not create GL entries or AR. | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**contractSubscription** | **number** |  | [optional] [default to undefined]
**nonContractSubscription** | **number** |  | [optional] [default to undefined]
**contractUsage** | **number** |  | [optional] [default to undefined]
**contractMilestone** | **number** |  | [optional] [default to undefined]
**nonContractUsage** | **number** |  | [optional] [default to undefined]
**prepaidCommit** | **number** |  | [optional] [default to undefined]
**reversesRevenueTransaction** | **number** | Scheduled row this negative row cancels when a contract is terminated. | [optional] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**productBundle** | **number** |  | [optional] [default to undefined]
**contractProductBundle** | **number** | Reference to contract-specific editable product bundle allocation | [optional] [default to undefined]
**contractBundle** | **number** |  | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]
**invoice** | **number** |  | [optional] [default to undefined]
**creditMemo** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**usageTier** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedRevenueTransactionRequest } from 'campfire-typescript-sdk';

const instance: PatchedRevenueTransactionRequest = {
    tags,
    source,
    description,
    externalId,
    clientExternalId,
    contractExternalId,
    contractSubscriptionExternalId,
    productExternalId,
    accountingPeriod,
    transactionDate,
    transactionEndDate,
    scheduledInvoiceDate,
    billedAmount,
    currency,
    exchangeRate,
    exchangeRateBook,
    recognized,
    amount,
    quantity,
    rate,
    discount,
    refunds,
    processingFees,
    platformFees,
    transfers,
    tax,
    balanceAdjustment,
    mrr,
    renewall,
    tagIds,
    tagGroupIds,
    isMigrationInvoiced,
    entity,
    client,
    contract,
    contractSubscription,
    nonContractSubscription,
    contractUsage,
    contractMilestone,
    nonContractUsage,
    prepaidCommit,
    reversesRevenueTransaction,
    product,
    productBundle,
    contractProductBundle,
    contractBundle,
    journalEntry,
    invoice,
    creditMemo,
    department,
    usageTier,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
