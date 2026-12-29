# RevenueTransaction


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [readonly] [default to undefined]
**entityName** | **string** |  | [optional] [readonly] [default to undefined]
**entityCurrency** | **string** |  | [optional] [readonly] [default to undefined]
**clientName** | **string** |  | [optional] [readonly] [default to undefined]
**clientCampfireId** | **string** |  | [readonly] [default to undefined]
**contractName** | **string** |  | [optional] [readonly] [default to undefined]
**contractStatus** | **string** |  | [optional] [readonly] [default to undefined]
**productName** | **string** |  | [optional] [readonly] [default to undefined]
**productBundleName** | **string** |  | [optional] [readonly] [default to undefined]
**productIsTaxable** | **boolean** |  | [optional] [readonly] [default to undefined]
**contractIdentifier** | **string** |  | [readonly] [default to undefined]
**clientIdentifier** | **string** |  | [readonly] [default to undefined]
**productIdentifier** | **string** |  | [readonly] [default to undefined]
**grossAmount** | **number** |  | [readonly] [default to undefined]
**countsTowardMrr** | **boolean** |  | [readonly] [default to undefined]
**recognizedRevenue** | **number** | What the close credits to revenue: recognized less any discount that nets into revenue. | [readonly] [default to undefined]
**invoiceNumber** | **string** |  | [optional] [readonly] [default to undefined]
**invoiceDate** | **string** |  | [optional] [readonly] [default to undefined]
**invoicePaymentStatus** | **string** |  | [optional] [readonly] [default to undefined]
**invoiceVoidedDate** | **string** |  | [optional] [readonly] [default to undefined]
**creditMemoNumber** | **string** |  | [optional] [readonly] [default to undefined]
**creditMemoDate** | **string** |  | [optional] [readonly] [default to undefined]
**creditMemoVoidedDate** | **string** |  | [optional] [readonly] [default to undefined]
**creditMemoApplicationStatus** | **string** |  | [optional] [readonly] [default to undefined]
**revenueType** | **string** |  | [optional] [readonly] [default to undefined]
**journalEntryOrder** | **string** |  | [optional] [readonly] [default to undefined]
**contractSubscriptionNotes** | **string** |  | [optional] [readonly] [default to undefined]
**subscriptionDiscount** | **number** |  | [readonly] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**parentDepartmentName** | **string** |  | [optional] [readonly] [default to undefined]
**parentDepartment** | **number** |  | [optional] [readonly] [default to undefined]
**tags** | [**Array&lt;TagInfo&gt;**](TagInfo.md) |  | [optional] [default to undefined]
**usageTierName** | **string** |  | [optional] [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [optional] [readonly] [default to undefined]
**anrokItemId** | **string** |  | [optional] [readonly] [default to undefined]
**sphereItemId** | **string** |  | [optional] [readonly] [default to undefined]
**fundingInstallment** | [**RevenueTransactionFundingInstallment**](RevenueTransactionFundingInstallment.md) |  | [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**externalId** | **string** |  | [optional] [default to undefined]
**producer** | **string** | Lane that owns this row\&#39;s money and date fields. NULL for every pre-loader producer. | [readonly] [default to undefined]
**warehouseRowKey** | **string** | Identity of the warehouse row this transaction projects, as &lt;connection_id&gt;:&lt;row_key&gt;. Distinct from external_id, which holds the bare Stripe object id that other lanes resolve back to Stripe by prefix. NULL for every producer except the Stripe top-down loader. | [readonly] [default to undefined]
**clientExternalId** | **string** |  | [optional] [default to undefined]
**contractExternalId** | **string** |  | [optional] [default to undefined]
**contractSubscriptionExternalId** | **string** |  | [optional] [default to undefined]
**productExternalId** | **string** |  | [optional] [default to undefined]
**accountingPeriod** | **string** |  | [optional] [default to undefined]
**transactionDate** | **string** |  | [optional] [default to undefined]
**transactionEndDate** | **string** |  | [optional] [default to undefined]
**scheduledInvoiceDate** | **string** |  | [optional] [default to undefined]
**billingChannel** | **string** |  | [readonly] [default to undefined]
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
**createdAt** | **string** |  | [readonly] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**contractSubscription** | **number** |  | [optional] [default to undefined]
**nonContractSubscription** | **number** |  | [optional] [default to undefined]
**contractUsage** | **number** |  | [optional] [default to undefined]
**contractMilestone** | **number** |  | [optional] [default to undefined]
**nonContractUsage** | **number** |  | [optional] [default to undefined]
**prepaidCommit** | **number** |  | [optional] [default to undefined]
**fundingRevenueTransaction** | **number** | Immutable prepaid funding installment allocated to this recognition-only row. | [readonly] [default to undefined]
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
import { RevenueTransaction } from 'campfire-typescript-sdk';

const instance: RevenueTransaction = {
    id,
    isDeleted,
    deletedAt,
    entityName,
    entityCurrency,
    clientName,
    clientCampfireId,
    contractName,
    contractStatus,
    productName,
    productBundleName,
    productIsTaxable,
    contractIdentifier,
    clientIdentifier,
    productIdentifier,
    grossAmount,
    countsTowardMrr,
    recognizedRevenue,
    invoiceNumber,
    invoiceDate,
    invoicePaymentStatus,
    invoiceVoidedDate,
    creditMemoNumber,
    creditMemoDate,
    creditMemoVoidedDate,
    creditMemoApplicationStatus,
    revenueType,
    journalEntryOrder,
    contractSubscriptionNotes,
    subscriptionDiscount,
    departmentName,
    parentDepartmentName,
    parentDepartment,
    tags,
    usageTierName,
    lastModifiedAt,
    anrokItemId,
    sphereItemId,
    fundingInstallment,
    source,
    description,
    externalId,
    producer,
    warehouseRowKey,
    clientExternalId,
    contractExternalId,
    contractSubscriptionExternalId,
    productExternalId,
    accountingPeriod,
    transactionDate,
    transactionEndDate,
    scheduledInvoiceDate,
    billingChannel,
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
    createdAt,
    entity,
    client,
    contract,
    contractSubscription,
    nonContractSubscription,
    contractUsage,
    contractMilestone,
    nonContractUsage,
    prepaidCommit,
    fundingRevenueTransaction,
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
