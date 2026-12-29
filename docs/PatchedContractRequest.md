# PatchedContractRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tags** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to 'USD']
**prepaidCommits** | [**Array&lt;NestedContractPrepaidCommitRequest&gt;**](NestedContractPrepaidCommitRequest.md) |  | [optional] [default to undefined]
**contractEndDate** | **string** | Fixed end date for standard contracts. Leave null for evergreen contracts (is_evergreen&#x3D;true). | [optional] [default to undefined]
**terminationDate** | **string** | First unearned service date when a standard contract was terminated early. | [optional] [default to undefined]
**isEvergreen** | **boolean** | Set true for evergreen contracts (no fixed end date). Evergreen contracts cannot also be auto-renew. Auto-renew is a legacy method to extend contracts. | [optional] [default to false]
**autoSendInvoices** | **boolean** | When true, generated invoices are automatically sent on their invoice date. | [optional] [default to false]
**skipEvergreenInvoiceGeneration** | **boolean** | For Evergreen contracts only. Set at contract creation; existing contracts cannot change this setting. False means current behavior. True skips only Campfire\&#39;s auto-generated evergreen invoices; revenue transactions still generate; existing invoices are not cleaned up. | [optional] [default to false]
**autoApplyCustomerStripeConfigToInvoices** | **boolean** | Evergreen contracts only. When true, evergreen-generated invoices inherit stripe_connection and use_stripe_auto_bill from the contract customer. | [optional] [default to false]
**excludeFromTaxConnection** | **boolean** | When true, invoices generated from this contract are created with exclude_from_tax_connection set, so no tax is calculated through the entity\&#39;s tax connection. | [optional] [default to false]
**usageTiers** | **string** |  | [optional] [default to undefined]
**invoiceEmail** | **string** |  | [optional] [default to undefined]
**billingFrequency** | [**BillingFrequencyEnum**](BillingFrequencyEnum.md) |  | [optional] [default to undefined]
**monthlyBillingPeriodAlignment** | [**MonthlyBillingPeriodAlignmentEnum**](MonthlyBillingPeriodAlignmentEnum.md) | Controls service-period boundaries for monthly subscription and usage billing. Anniversary preserves contract-date boundaries; calendar month creates leading and trailing stubs.  * &#x60;anniversary&#x60; - Contract anniversary * &#x60;calendar_month&#x60; - Calendar month | [optional] [default to undefined]
**dealName** | **string** |  | [optional] [default to undefined]
**dealId** | **string** |  | [optional] [default to undefined]
**consultant** | **string** |  | [optional] [default to undefined]
**closedDate** | **string** |  | [optional] [default to undefined]
**totalContractValue** | **number** |  | [optional] [default to undefined]
**contractStartDate** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**crmLink** | **string** |  | [optional] [default to undefined]
**contractLink** | **string** |  | [optional] [default to undefined]
**status** | [**ContractStatusEnum**](ContractStatusEnum.md) |  | [optional] [default to undefined]
**source** | [**ContractSourceEnum**](ContractSourceEnum.md) |  | [optional] [default to undefined]
**sourceDealData** | **any** |  | [optional] [default to undefined]
**autoRenew** | **boolean** |  | [optional] [default to undefined]
**autoRenewDuration** | **number** |  | [optional] [default to undefined]
**autoRenewInvoice** | **boolean** |  | [optional] [default to undefined]
**splitUsageInvoicesByChannel** | **boolean** | Bill this contract\&#39;s PAYGO usage and overage as one invoice per sales channel named on the usage. | [optional] [default to undefined]
**evergreenDateBoundaryMode** | [**EvergreenDateBoundaryModeEnum**](EvergreenDateBoundaryModeEnum.md) | Controls evergreen subscription date boundaries. CONTRACT_PERIOD preserves contract billing-period alignment; EXACT_DATE uses the subscriptions\&#39; exact service dates.  * &#x60;CONTRACT_PERIOD&#x60; - Contract billing period * &#x60;EXACT_DATE&#x60; - Exact service dates | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**minimumMonthlyCommitmentAmount** | **number** | Minimum monthly commitment amount (allowance threshold) | [optional] [default to undefined]
**minimumMonthlyCommitmentQuantity** | **number** | Minimum monthly commitment quantity (allowance threshold in units) | [optional] [default to undefined]
**purchaseOrderNumber** | **string** |  | [optional] [default to undefined]
**billingAddress** | **string** | Bill-to address for invoices from this contract. Null inherits the client\&#39;s. | [optional] [default to undefined]
**billingAddressee** | **string** | Bill-to addressee for invoices from this contract. Null inherits the client\&#39;s. | [optional] [default to undefined]
**shippingAddress** | **string** | Ship-to address for invoices from this contract. Null inherits the client\&#39;s. | [optional] [default to undefined]
**shippingAddressee** | **string** | Ship-to addressee for invoices from this contract. Null inherits the client\&#39;s. | [optional] [default to undefined]
**invoiceCcEmails** | **string** | Comma-separated addresses copied on invoices from this contract. | [optional] [default to undefined]
**vatNumber** | **string** | Tax ID printed on invoices from this contract. Null inherits the client\&#39;s. | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**defaultPaymentTerm** | **number** | Contract-level default payment term for generated invoices. Currently applied only to automatically generated Evergreen invoices; other contract invoice flows retain their existing payment-term selection behavior. Support may be extended to additional contract types in the future. | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**journalEntries** | **Array&lt;number&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedContractRequest } from 'campfire-typescript-sdk';

const instance: PatchedContractRequest = {
    tags,
    currency,
    prepaidCommits,
    contractEndDate,
    terminationDate,
    isEvergreen,
    autoSendInvoices,
    skipEvergreenInvoiceGeneration,
    autoApplyCustomerStripeConfigToInvoices,
    excludeFromTaxConnection,
    usageTiers,
    invoiceEmail,
    billingFrequency,
    monthlyBillingPeriodAlignment,
    dealName,
    dealId,
    consultant,
    closedDate,
    totalContractValue,
    contractStartDate,
    exchangeRate,
    exchangeRateBook,
    crmLink,
    contractLink,
    status,
    source,
    sourceDealData,
    autoRenew,
    autoRenewDuration,
    autoRenewInvoice,
    splitUsageInvoicesByChannel,
    evergreenDateBoundaryMode,
    tagIds,
    tagGroupIds,
    minimumMonthlyCommitmentAmount,
    minimumMonthlyCommitmentQuantity,
    purchaseOrderNumber,
    billingAddress,
    billingAddressee,
    shippingAddress,
    shippingAddressee,
    invoiceCcEmails,
    vatNumber,
    entity,
    client,
    defaultPaymentTerm,
    department,
    journalEntries,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
