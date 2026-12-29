# PatchedContractPrepaidCommitRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**client** | **number** |  | [optional] [default to undefined]
**createFundingTransactions** | **boolean** | Create native funding revenue transactions for this commit. Off when another system funds it. | [optional] [default to undefined]
**projectUsageRevenue** | **boolean** | Project native usage revenue for this commit. Off when another system recognizes it. | [optional] [default to undefined]
**externalInvoiceId** | **string** |  | [optional] [default to undefined]
**externalInvoiceLineId** | **string** |  | [optional] [default to undefined]
**invoiceReferenceStripeConnection** | **number** | Stripe account whose namespace the external invoice references belong to. | [optional] [default to undefined]
**invoiceBasis** | [**InvoiceBasisEnum**](InvoiceBasisEnum.md) |  | [optional] [default to undefined]
**billingCadence** | [**BillingCadence450Enum**](BillingCadence450Enum.md) |  | [optional] [default to undefined]
**billingTiming** | [**BillingTimingEnum**](BillingTimingEnum.md) |  | [optional] [default to undefined]
**firstInvoiceDate** | **string** |  | [optional] [default to undefined]
**billingPaymentTerm** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**eligibleUsageProducts** | **Array&lt;string&gt;** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**totalValue** | **number** |  | [optional] [default to undefined]
**discountPercentage** | **number** | Discount applied to gross usage (e.g. 20.00 for 20%) | [optional] [default to undefined]
**rate** | **number** | List price per unit. Prepaid usage &#x3D; rate * (1 - discount%). Overage &#x3D; rate (no discount). | [optional] [default to undefined]
**quantity** | **string** |  | [optional] [default to undefined]
**unit** | **string** |  | [optional] [default to undefined]
**drawdownBasis** | [**DrawdownBasisEnum**](DrawdownBasisEnum.md) |  | [optional] [default to undefined]
**splitBillingByUsageProduct** | **boolean** | Bill PAYGO usage as one line per usage product\&#39;s accounting product instead of one commit line. | [optional] [default to undefined]
**contractUsageTerm** | **string** |  | [optional] [default to undefined]
**valuationPool** | **number** |  | [optional] [default to undefined]
**usagePricing** | [**CommitUsagePricingRequest**](CommitUsagePricingRequest.md) |  | [optional] [default to undefined]
**usagePricingTerms** | [**Array&lt;LifetimePriceEntryRequest&gt;**](LifetimePriceEntryRequest.md) |  | [optional] [default to undefined]
**startDate** | **string** |  | [optional] [default to undefined]
**expirationDate** | **string** |  | [optional] [default to undefined]
**priority** | **number** | Drawdown order when multiple commits exist (lower &#x3D; higher priority) | [optional] [default to undefined]
**subledger** | **number** |  | [optional] [default to undefined]
**overageInvoiceCadence** | [**OverageInvoiceCadenceEnum**](OverageInvoiceCadenceEnum.md) | How often overage/on-demand usage is invoiced  * &#x60;monthly&#x60; - Monthly * &#x60;quarterly&#x60; - Quarterly * &#x60;biannual&#x60; - Bi Annualy * &#x60;annual&#x60; - Annual * &#x60;one_time&#x60; - One Time * &#x60;custom&#x60; - Custom | [optional] [default to undefined]
**autoSendOverageInvoices** | **boolean** | Automatically send overage invoices when generated | [optional] [default to undefined]
**overageInvoiceStartMonth** | **string** | Anchor date for overage billing cycles. Defaults to start_date. | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**tags** | **Array&lt;number&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedContractPrepaidCommitRequest } from 'campfire-typescript-sdk';

const instance: PatchedContractPrepaidCommitRequest = {
    client,
    createFundingTransactions,
    projectUsageRevenue,
    externalInvoiceId,
    externalInvoiceLineId,
    invoiceReferenceStripeConnection,
    invoiceBasis,
    billingCadence,
    billingTiming,
    firstInvoiceDate,
    billingPaymentTerm,
    entity,
    product,
    eligibleUsageProducts,
    name,
    description,
    currency,
    exchangeRate,
    exchangeRateBook,
    totalValue,
    discountPercentage,
    rate,
    quantity,
    unit,
    drawdownBasis,
    splitBillingByUsageProduct,
    contractUsageTerm,
    valuationPool,
    usagePricing,
    usagePricingTerms,
    startDate,
    expirationDate,
    priority,
    subledger,
    overageInvoiceCadence,
    autoSendOverageInvoices,
    overageInvoiceStartMonth,
    department,
    tags,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
