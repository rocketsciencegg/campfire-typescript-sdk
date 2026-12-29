# AccountingCreditMemo


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**lines** | [**Array&lt;AccountingCreditMemoLine&gt;**](AccountingCreditMemoLine.md) |  | [default to undefined]
**payments** | [**Array&lt;AccountingCreditMemoPayment&gt;**](AccountingCreditMemoPayment.md) |  | [readonly] [default to undefined]
**amountRemaining** | **number** | Calculate amount remaining from database fields | [readonly] [default to undefined]
**entityName** | **string** |  | [readonly] [default to undefined]
**entityCurrency** | **string** |  | [readonly] [default to undefined]
**clientName** | **string** |  | [optional] [readonly] [default to undefined]
**clientCampfireId** | **string** |  | [readonly] [default to undefined]
**clientEmail** | **string** |  | [readonly] [default to undefined]
**contractName** | **string** |  | [optional] [readonly] [default to undefined]
**sourceInvoice** | **number** |  | [readonly] [default to undefined]
**sourceInvoiceNumber** | **string** |  | [readonly] [default to undefined]
**revenueContract** | **number** | Revenue contract to link this credit memo to at creation. | [optional] [default to undefined]
**revenueContractName** | **string** |  | [readonly] [default to undefined]
**revenueContractNumber** | **string** |  | [readonly] [default to undefined]
**creditAccountNumber** | **string** |  | [optional] [readonly] [default to undefined]
**creditAccountName** | **string** | Combines account number and name in the format \&quot;number - name\&quot; | [readonly] [default to undefined]
**attachments** | **Array&lt;any&gt;** |  | [readonly] [default to undefined]
**creditMemoNumber** | **string** |  | [optional] [default to undefined]
**voidedDate** | **string** |  | [readonly] [default to undefined]
**voidedJournalEntryOrder** | **string** |  | [optional] [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [optional] [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [optional] [readonly] [default to undefined]
**searchVector** | **string** |  | [readonly] [default to undefined]
**searchText** | **string** |  | [readonly] [default to undefined]
**creditMemoType** | [**CreditMemoTypeEnum**](CreditMemoTypeEnum.md) |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**creditMemoDate** | **string** |  | [default to undefined]
**appliedDate** | **string** |  | [optional] [default to undefined]
**messageOnCreditMemo** | **string** |  | [optional] [default to undefined]
**applicationStatus** | [**ApplicationStatusEnum**](ApplicationStatusEnum.md) |  | [readonly] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastSentAt** | **string** |  | [optional] [default to undefined]
**anrokTransactionId** | **string** | ID of the negation transaction in Anrok for this credit memo | [readonly] [default to undefined]
**excludeFromTaxConnection** | **boolean** | When true, no tax is calculated through, and no transaction is created in, the entity\&#39;s tax connection for this credit memo. Set at creation; cannot be changed. | [optional] [default to undefined]
**integrationId** | **string** |  | [optional] [default to undefined]
**integrationContext** | **any** |  | [optional] [default to undefined]
**vatNumber** | **string** |  | [optional] [default to undefined]
**billingAddressee** | **string** |  | [optional] [default to undefined]
**billingAddress** | **string** |  | [optional] [default to undefined]
**shippingAddressee** | **string** |  | [optional] [default to undefined]
**shippingAddress** | **string** |  | [optional] [default to undefined]
**purchaseOrderNumber** | **string** |  | [optional] [default to undefined]
**totalAmount** | **number** | Sum of all line item amounts | [optional] [default to undefined]
**amountUsed** | **number** | Sum of all non-voided payment amounts | [readonly] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**creditAccount** | **number** |  | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]
**anrokConnection** | **number** |  | [optional] [default to undefined]
**avalaraConnection** | **number** |  | [optional] [default to undefined]
**sphereConnection** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingCreditMemo } from 'campfire-typescript-sdk';

const instance: AccountingCreditMemo = {
    id,
    lines,
    payments,
    amountRemaining,
    entityName,
    entityCurrency,
    clientName,
    clientCampfireId,
    clientEmail,
    contractName,
    sourceInvoice,
    sourceInvoiceNumber,
    revenueContract,
    revenueContractName,
    revenueContractNumber,
    creditAccountNumber,
    creditAccountName,
    attachments,
    creditMemoNumber,
    voidedDate,
    voidedJournalEntryOrder,
    lastModifiedAt,
    isDeleted,
    deletedAt,
    searchVector,
    searchText,
    creditMemoType,
    refNumber,
    creditMemoDate,
    appliedDate,
    messageOnCreditMemo,
    applicationStatus,
    currency,
    exchangeRate,
    exchangeRateBook,
    createdAt,
    lastSentAt,
    anrokTransactionId,
    excludeFromTaxConnection,
    integrationId,
    integrationContext,
    vatNumber,
    billingAddressee,
    billingAddress,
    shippingAddressee,
    shippingAddress,
    purchaseOrderNumber,
    totalAmount,
    amountUsed,
    chatId,
    entity,
    client,
    creditAccount,
    journalEntry,
    contract,
    voidedJournalEntry,
    anrokConnection,
    avalaraConnection,
    sphereConnection,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
