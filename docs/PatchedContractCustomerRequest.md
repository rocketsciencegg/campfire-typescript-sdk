# PatchedContractCustomerRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**contacts** | [**Array&lt;VendorContactRequest&gt;**](VendorContactRequest.md) |  | [optional] [default to undefined]
**vendorType** | [**VendorType391Enum**](VendorType391Enum.md) |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**dba** | **string** |  | [optional] [default to undefined]
**companyName** | **string** |  | [optional] [default to undefined]
**website** | **string** |  | [optional] [default to undefined]
**firstName** | **string** |  | [optional] [default to undefined]
**lastName** | **string** |  | [optional] [default to undefined]
**email** | **string** |  | [optional] [default to undefined]
**phoneNumber** | **string** |  | [optional] [default to undefined]
**mobileNumber** | **string** |  | [optional] [default to undefined]
**addressStreet1** | **string** |  | [optional] [default to undefined]
**addressStreet2** | **string** |  | [optional] [default to undefined]
**city** | **string** |  | [optional] [default to undefined]
**state** | **string** |  | [optional] [default to undefined]
**zipCode** | **string** |  | [optional] [default to undefined]
**country** | **string** |  | [optional] [default to undefined]
**billingAddressStreet1** | **string** |  | [optional] [default to undefined]
**billingAddressStreet2** | **string** |  | [optional] [default to undefined]
**billingCity** | **string** |  | [optional] [default to undefined]
**billingState** | **string** |  | [optional] [default to undefined]
**billingZipCode** | **string** |  | [optional] [default to undefined]
**billingCountry** | **string** |  | [optional] [default to undefined]
**shippingAddressee** | **string** |  | [optional] [default to undefined]
**billingAddressee** | **string** |  | [optional] [default to undefined]
**notes** | **string** |  | [optional] [default to undefined]
**businessIdSsn** | **string** |  | [optional] [default to undefined]
**is1099** | **boolean** |  | [optional] [default to undefined]
**isReseller** | **boolean** |  | [optional] [default to undefined]
**vatNumber** | **string** |  | [optional] [default to undefined]
**businessType** | **string** | Business type classification (e.g., Korean NTS 업태) | [optional] [default to undefined]
**businessCategory** | **string** | Business category classification (e.g., Korean NTS 종목) | [optional] [default to undefined]
**entityUseCode** | **string** | Avalara entity/use code for tax exemptions (e.g., A - Federal Government, B - State/Local Govt) | [optional] [default to undefined]
**withholdingTaxId** | **string** | Vendor\&#39;s tax-authority ID for withholding (PAN for India, TZ for Israel). Dedicated field since these have format/checksum rules distinct from business_id_ssn. | [optional] [default to undefined]
**itaDeductionTypeCode** | **string** | Israel tax compliance: ITA nature-of-payment deduction type code for Form 856. | [optional] [default to undefined]
**itaVendorEntityCode** | [**ItaVendorEntityCodeEnum**](ItaVendorEntityCodeEnum.md) | Israel tax compliance: vendor residency classification for Form 856.  * &#x60;0&#x60; - Israeli company * &#x60;2&#x60; - PA resident * &#x60;3&#x60; - Foreign individual * &#x60;5&#x60; - Foreign company | [optional] [default to undefined]
**itaVendorEntityType** | [**ItaVendorEntityTypeEnum**](ItaVendorEntityTypeEnum.md) | Israel tax compliance: vendor legal-form classification for Form 856.  * &#x60;1&#x60; - Individual * &#x60;2&#x60; - Company * &#x60;3&#x60; - Osek | [optional] [default to undefined]
**stripeCustomerId** | **string** |  | [optional] [default to undefined]
**useStripeAutoBill** | **boolean** |  | [optional] [default to undefined]
**billVendorId** | **string** |  | [optional] [default to undefined]
**externalId** | **string** |  | [optional] [default to undefined]
**source** | [**Source3b3Enum**](Source3b3Enum.md) |  | [optional] [default to undefined]
**invoiceMessage** | **string** |  | [optional] [default to undefined]
**abbreviation** | **string** |  | [optional] [default to undefined]
**status** | [**Status372Enum**](Status372Enum.md) |  | [optional] [default to undefined]
**anrokCustomerId** | **string** |  | [optional] [default to undefined]
**avalaraCustomerId** | **string** |  | [optional] [default to undefined]
**netsuiteCustomerId** | **string** |  | [optional] [default to undefined]
**terms** | [**TermsEnum**](TermsEnum.md) |  | [optional] [default to undefined]
**invoiceLabels** | **any** |  | [optional] [default to undefined]
**invoiceLanguage** | **string** |  | [optional] [default to undefined]
**customer** | **number** |  | [optional] [default to undefined]
**parent** | **number** |  | [optional] [default to undefined]
**stripeConnection** | **number** |  | [optional] [default to undefined]
**defaultExpenseCategory** | **number** |  | [optional] [default to undefined]
**vendorCustomField1** | **number** |  | [optional] [default to undefined]
**paymentTerm** | **number** | Payment term for this vendor | [optional] [default to undefined]

## Example

```typescript
import { PatchedContractCustomerRequest } from 'campfire-typescript-sdk';

const instance: PatchedContractCustomerRequest = {
    contacts,
    vendorType,
    name,
    dba,
    companyName,
    website,
    firstName,
    lastName,
    email,
    phoneNumber,
    mobileNumber,
    addressStreet1,
    addressStreet2,
    city,
    state,
    zipCode,
    country,
    billingAddressStreet1,
    billingAddressStreet2,
    billingCity,
    billingState,
    billingZipCode,
    billingCountry,
    shippingAddressee,
    billingAddressee,
    notes,
    businessIdSsn,
    is1099,
    isReseller,
    vatNumber,
    businessType,
    businessCategory,
    entityUseCode,
    withholdingTaxId,
    itaDeductionTypeCode,
    itaVendorEntityCode,
    itaVendorEntityType,
    stripeCustomerId,
    useStripeAutoBill,
    billVendorId,
    externalId,
    source,
    invoiceMessage,
    abbreviation,
    status,
    anrokCustomerId,
    avalaraCustomerId,
    netsuiteCustomerId,
    terms,
    invoiceLabels,
    invoiceLanguage,
    customer,
    parent,
    stripeConnection,
    defaultExpenseCategory,
    vendorCustomField1,
    paymentTerm,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
