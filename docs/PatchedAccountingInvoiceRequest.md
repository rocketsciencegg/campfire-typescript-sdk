# PatchedAccountingInvoiceRequest

Expose stable two-decimal overage and pay-as-you-go totals on invoice serializers.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**lines** | [**Array&lt;AccountingInvoiceLineRequest&gt;**](AccountingInvoiceLineRequest.md) |  | [optional] [default to undefined]
**invoiceNumber** | **string** |  | [optional] [default to undefined]
**revenueTransactions** | **Array&lt;number&gt;** | Write-only. Revenue transaction IDs to link to this invoice. This field is never included in responses. | [optional] [default to undefined]
**revenueContractInvoice** | **number** | Contract billing-schedule invoice to link this AR invoice to at creation. | [optional] [default to undefined]
**revenueContractLink** | **number** | Revenue contract to link this AR invoice to at creation, outside its billing schedule. | [optional] [default to undefined]
**itemDate** | **string** |  | [optional] [default to undefined]
**migratedJournalId** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**departmentName** | **string** |  | [optional] [default to undefined]
**tags** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**emailExcludedRecipients** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**includeExpenseAttachments** | **boolean** | Copy onto the invoice the files attached to the journals and bills of the project expenses its lines bill. Invoice attachments are emailed with the invoice. A project\&#39;s default_include_expense_attachments is not applied here: send true to copy the files. Files of expenses later removed from the invoice are removed with them. | [optional] [default to undefined]
**counterpartyEntity** | **number** |  | [optional] [default to undefined]
**csvUploadRunId** | **number** | Upload run to record this row against; must be one of your own runs. Ignored on update. | [optional] [default to undefined]
**csvUploadRowNumber** | **number** | Spreadsheet row this document starts on (the header is row 1), recorded with it. Ignored on update. | [optional] [default to undefined]
**autoSendInvoice** | **boolean** |  | [optional] [default to undefined]
**autoSendInvoiceAt** | **string** |  | [optional] [default to undefined]
**invoiceEmailTo** | [**InvoiceEmailToEnum**](InvoiceEmailToEnum.md) | Which party\&#39;s addresses the invoice email goes to. Null means Bill To.  * &#x60;bill_to&#x60; - Bill To * &#x60;ship_to&#x60; - Ship To * &#x60;both&#x60; - Both | [optional] [default to undefined]
**reminderSentDates** | **any** | Dictionary tracking when reminders were sent for each day overdue (e.g., {\&#39;5\&#39;: \&#39;2024-01-15\&#39;, \&#39;10\&#39;: \&#39;2024-01-20\&#39;}) | [optional] [default to undefined]
**preDueReminderSentDates** | **any** | Dictionary tracking when pre-due reminders were sent for each day before due date (e.g., {\&#39;3\&#39;: \&#39;2024-01-10\&#39;, \&#39;7\&#39;: \&#39;2024-01-06\&#39;}) | [optional] [default to undefined]
**billingAddress** | **string** |  | [optional] [default to undefined]
**billingAddressee** | **string** |  | [optional] [default to undefined]
**shippingAddress** | **string** |  | [optional] [default to undefined]
**shippingAddressee** | **string** |  | [optional] [default to undefined]
**terms** | [**TermsEnum**](TermsEnum.md) |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**purchaseOrderNumber** | **string** |  | [optional] [default to undefined]
**invoiceDate** | **string** |  | [optional] [default to undefined]
**dueDate** | **string** |  | [optional] [default to undefined]
**shippingDate** | **string** |  | [optional] [default to undefined]
**paidDate** | **string** |  | [optional] [default to undefined]
**uncollectibleDate** | **string** |  | [optional] [default to undefined]
**periodStart** | **string** |  | [optional] [default to undefined]
**periodEnd** | **string** |  | [optional] [default to undefined]
**locationOfSale** | **string** |  | [optional] [default to undefined]
**messageOnInvoice** | **string** |  | [optional] [default to undefined]
**itaAllocationNumber** | **string** |  | [optional] [default to undefined]
**paymentStatus** | [**PaymentStatusCdcEnum**](PaymentStatusCdcEnum.md) |  | [optional] [default to undefined]
**anrokTransactionId** | **string** | ID of the transaction in Anrok (set when transaction is created) | [optional] [default to undefined]
**excludeFromTaxConnection** | **boolean** | When true, no tax is calculated through, and no transaction is created in, the entity\&#39;s tax connection for this invoice. Set at creation; cannot be changed. | [optional] [default to undefined]
**warningMessage** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**integrationId** | **string** |  | [optional] [default to undefined]
**integrationContext** | **any** |  | [optional] [default to undefined]
**vatNumber** | **string** |  | [optional] [default to undefined]
**vatNumberFromContract** | **boolean** | Set when the stamped vat_number came from the invoice\&#39;s contract; the PDF then prints it instead of the client\&#39;s current tax ID. | [optional] [default to undefined]
**shippingAddressFromContract** | **boolean** | Set when the stamped shipping_address came from the invoice\&#39;s contract; connector tax is then quoted at that address instead of the client\&#39;s. | [optional] [default to undefined]
**taxExempt** | **boolean** | Snapshot of the contract\&#39;s tax exemption when the invoice was generated; no tax is calculated. | [optional] [default to undefined]
**discount** | **number** | Discount amount for the invoice | [optional] [default to undefined]
**paymentTermAppliedDiscount** | **number** | Discount amount applied based on payment term early payment discount | [optional] [default to undefined]
**useStripeAutoBill** | **boolean** |  | [optional] [default to undefined]
**stripePaymentLinkId** | **string** |  | [optional] [default to undefined]
**stripePaymentIntentId** | **string** |  | [optional] [default to undefined]
**stripeInvoiceId** | **string** |  | [optional] [default to undefined]
**stripePdfUrl** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**isMigrated** | **boolean** | True for invoices imported via opening balance migration (no finalization JE). | [optional] [default to undefined]
**invoiceLabels** | **any** |  | [optional] [default to undefined]
**invoiceLanguage** | **string** |  | [optional] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**paymentTerm** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**avalaraConnection** | **number** |  | [optional] [default to undefined]
**sphereConnection** | **number** |  | [optional] [default to undefined]
**anrokConnection** | **number** |  | [optional] [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**stripeConnection** | **number** |  | [optional] [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedAccountingInvoiceRequest } from 'campfire-typescript-sdk';

const instance: PatchedAccountingInvoiceRequest = {
    lines,
    invoiceNumber,
    revenueTransactions,
    revenueContractInvoice,
    revenueContractLink,
    itemDate,
    migratedJournalId,
    department,
    departmentName,
    tags,
    emailExcludedRecipients,
    chatUuid,
    includeExpenseAttachments,
    counterpartyEntity,
    csvUploadRunId,
    csvUploadRowNumber,
    autoSendInvoice,
    autoSendInvoiceAt,
    invoiceEmailTo,
    reminderSentDates,
    preDueReminderSentDates,
    billingAddress,
    billingAddressee,
    shippingAddress,
    shippingAddressee,
    terms,
    refNumber,
    purchaseOrderNumber,
    invoiceDate,
    dueDate,
    shippingDate,
    paidDate,
    uncollectibleDate,
    periodStart,
    periodEnd,
    locationOfSale,
    messageOnInvoice,
    itaAllocationNumber,
    paymentStatus,
    anrokTransactionId,
    excludeFromTaxConnection,
    warningMessage,
    currency,
    exchangeRate,
    exchangeRateBook,
    integrationId,
    integrationContext,
    vatNumber,
    vatNumberFromContract,
    shippingAddressFromContract,
    taxExempt,
    discount,
    paymentTermAppliedDiscount,
    useStripeAutoBill,
    stripePaymentLinkId,
    stripePaymentIntentId,
    stripeInvoiceId,
    stripePdfUrl,
    source,
    sourceId,
    isMigrated,
    invoiceLabels,
    invoiceLanguage,
    chatId,
    entity,
    client,
    paymentTerm,
    contract,
    avalaraConnection,
    sphereConnection,
    anrokConnection,
    taxRate,
    stripeConnection,
    sourceFile,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
