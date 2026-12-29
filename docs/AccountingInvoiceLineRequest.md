# AccountingInvoiceLineRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**invoice** | **number** |  | [optional] [default to undefined]
**serviceDate** | **string** |  | [optional] [default to undefined]
**billedExpenseIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**revenueContractLine** | **number** | With revenue_contract_link at creation: the contract line this line bills. | [optional] [default to undefined]
**billedTimeIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**chargeType** | [**ChargeTypeEnum**](ChargeTypeEnum.md) | Billing charge classification for generated invoice lines; null when unclassified.  * &#x60;prepaid_commit&#x60; - Prepaid commitment * &#x60;overage&#x60; - Overage * &#x60;paygo&#x60; - Pay-as-you-go | [optional] [default to undefined]
**quantity** | **number** |  | [optional] [default to undefined]
**rate** | **number** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**tax** | **number** |  | [optional] [default to undefined]
**taxDescription** | **string** |  | [optional] [default to undefined]
**entityUseCode** | **string** | Avalara entity/use code for line-level tax exemptions | [optional] [default to undefined]
**discount** | **number** | Discount amount in currency | [optional] [default to undefined]
**discountPercentage** | **number** | Discount percentage (0-100) | [optional] [default to undefined]
**discountAmount** | **number** | Discount amount calculated from percentage | [optional] [default to undefined]
**product** | **number** |  | [optional] [default to undefined]
**productBundle** | **number** |  | [optional] [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**withholdingTaxRate** | **number** | Marks this line as subject to withholding; used for preview only. Null &#x3D; not subject. | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingInvoiceLineRequest } from 'campfire-typescript-sdk';

const instance: AccountingInvoiceLineRequest = {
    invoice,
    serviceDate,
    billedExpenseIds,
    revenueContractLine,
    billedTimeIds,
    description,
    chargeType,
    quantity,
    rate,
    currency,
    amount,
    tax,
    taxDescription,
    entityUseCode,
    discount,
    discountPercentage,
    discountAmount,
    product,
    productBundle,
    taxRate,
    withholdingTaxRate,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
