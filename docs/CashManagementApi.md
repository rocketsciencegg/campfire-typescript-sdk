# CashManagementApi

All URIs are relative to *https://api.meetcampfire.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**bankAccountTotalsRetrieve**](#bankaccounttotalsretrieve) | **GET** /ca/api/account/totals | Bank Account Totals|
|[**caApiAccountCheckSignatureCreate**](#caapiaccountchecksignaturecreate) | **POST** /ca/api/account/{id}/check-signature | Upload Check Signature|
|[**caApiAccountCheckSignatureDestroy**](#caapiaccountchecksignaturedestroy) | **DELETE** /ca/api/account/{id}/check-signature | Remove Check Signature|
|[**caApiAccountCheckSignatureRetrieve**](#caapiaccountchecksignatureretrieve) | **GET** /ca/api/account/{id}/check-signature | Get Check Signature Link|
|[**caApiAccountDeleteCreate**](#caapiaccountdeletecreate) | **POST** /ca/api/account/{id}/delete | Delete Bank Account|
|[**caApiAccountDestroy**](#caapiaccountdestroy) | **DELETE** /ca/api/account/{id} | Delete Bank Account (deprecated)|
|[**caApiAccountPartialUpdate**](#caapiaccountpartialupdate) | **PATCH** /ca/api/account/{id} | Partial Update Bank Account|
|[**caApiAccountRetrieve**](#caapiaccountretrieve) | **GET** /ca/api/account/{id} | Retrieve Bank Account|
|[**caApiAccountUpdate**](#caapiaccountupdate) | **PUT** /ca/api/account/{id} | Update Bank Account|
|[**caApiBankFeedCreate**](#caapibankfeedcreate) | **POST** /ca/api/bank-feed/{account_id} | Post Bank Feed|
|[**caApiTransactionDestroy**](#caapitransactiondestroy) | **DELETE** /ca/api/transaction/{id} | Delete Bank Transaction|
|[**caApiTransactionPartialUpdate**](#caapitransactionpartialupdate) | **PATCH** /ca/api/transaction/{id} | Partial Update Bank Transaction|
|[**caApiTransactionRetrieve**](#caapitransactionretrieve) | **GET** /ca/api/transaction/{id} | Retrieve Bank Transaction|
|[**caApiTransactionUpdate**](#caapitransactionupdate) | **PUT** /ca/api/transaction/{id} | Update Bank Transaction|
|[**createAccount**](#createaccount) | **POST** /ca/api/account | Create Bank Account|
|[**createBankTransaction**](#createbanktransaction) | **POST** /ca/api/transaction | Create Bank Transaction|
|[**listAccounts**](#listaccounts) | **GET** /ca/api/account | List Bank Accounts|
|[**listBankTransactions**](#listbanktransactions) | **GET** /ca/api/transaction | List Bank Transactions|

# **bankAccountTotalsRetrieve**
> BankAccountTotals bankAccountTotalsRetrieve()

Current balance per currency of the accounts in the cash total: everything except credit cards, loans, liability accounts and disconnected Plaid accounts. For Cash Application customers, also the net amount and count per currency of bank rows not yet matched into the ledger.

### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)

const { status, data } = await apiInstance.bankAccountTotalsRetrieve(
    includeDeleted
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|


### Return type

**BankAccountTotals**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountCheckSignatureCreate**
> CheckSignatureUploaded caApiAccountCheckSignatureCreate()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let file: File; // (default to undefined)

const { status, data } = await apiInstance.caApiAccountCheckSignatureCreate(
    id,
    file
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|
| **file** | [**File**] |  | defaults to undefined|


### Return type

**CheckSignatureUploaded**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountCheckSignatureDestroy**
> caApiAccountCheckSignatureDestroy()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.caApiAccountCheckSignatureDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountCheckSignatureRetrieve**
> CheckSignatureLink caApiAccountCheckSignatureRetrieve()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.caApiAccountCheckSignatureRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**CheckSignatureLink**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountDeleteCreate**
> caApiAccountDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let newAccount: number; //ID of the bank account to reassign transactions to before deletion (optional) (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.caApiAccountDeleteCreate(
    id,
    newAccount,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|
| **newAccount** | [**number**] | ID of the bank account to reassign transactions to before deletion | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountDestroy**
> DraftQueue caApiAccountDestroy()

Deprecated: use `POST /ca/api/account/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let newAccount: number; //ID of the bank account to reassign transactions to before deletion (optional) (default to undefined)

const { status, data } = await apiInstance.caApiAccountDestroy(
    id,
    newAccount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|
| **newAccount** | [**number**] | ID of the bank account to reassign transactions to before deletion | (optional) defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**400** | The account was not deleted: the reassignment target is invalid, or one of its bank transactions is used by Cash Application. The reason is in &#x60;error&#x60;. |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountPartialUpdate**
> BankAccount caApiAccountPartialUpdate()


### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    PatchedBankAccountRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let patchedBankAccountRequest: PatchedBankAccountRequest; // (optional)

const { status, data } = await apiInstance.caApiAccountPartialUpdate(
    id,
    patchedBankAccountRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedBankAccountRequest** | **PatchedBankAccountRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankAccount**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountRetrieve**
> BankAccount caApiAccountRetrieve()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.caApiAccountRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankAccount**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiAccountUpdate**
> BankAccount caApiAccountUpdate(bankAccountRequest)


### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    BankAccountRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let bankAccountRequest: BankAccountRequest; //

const { status, data } = await apiInstance.caApiAccountUpdate(
    id,
    bankAccountRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bankAccountRequest** | **BankAccountRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankAccount**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiBankFeedCreate**
> CaApiBankFeedCreate201Response caApiBankFeedCreate(bankFeedRequest)

Ingest bank feed data for a specific bank account. Creates bank transactions, updates account balances, and triggers auto-categorization. Each transaction also posts a journal entry unless the customer has \'skip journal on bank sync\' enabled, in which case only the bank transaction is recorded.

### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    BankFeedRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let accountId: number; // (default to undefined)
let bankFeedRequest: BankFeedRequest; //

const { status, data } = await apiInstance.caApiBankFeedCreate(
    accountId,
    bankFeedRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bankFeedRequest** | **BankFeedRequest**|  | |
| **accountId** | [**number**] |  | defaults to undefined|


### Return type

**CaApiBankFeedCreate201Response**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiTransactionDestroy**
> DraftQueue caApiTransactionDestroy()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.caApiTransactionDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**400** | The bank transaction is used by Cash Application and was not deleted. The reason is in &#x60;error&#x60;. |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiTransactionPartialUpdate**
> BankTransaction caApiTransactionPartialUpdate()


### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    PatchedBankTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let patchedBankTransactionRequest: PatchedBankTransactionRequest; // (optional)

const { status, data } = await apiInstance.caApiTransactionPartialUpdate(
    id,
    patchedBankTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedBankTransactionRequest** | **PatchedBankTransactionRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Invalid input, or &#x60;excluded: true&#x60; was refused because the bank transaction is posted to a journal entry beyond its feed journal or shares one with a Brex record. The reason is in &#x60;error&#x60;. |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiTransactionRetrieve**
> BankTransaction caApiTransactionRetrieve()


### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.caApiTransactionRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **caApiTransactionUpdate**
> BankTransaction caApiTransactionUpdate(bankTransactionRequest)


### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    BankTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let id: number; // (default to undefined)
let bankTransactionRequest: BankTransactionRequest; //

const { status, data } = await apiInstance.caApiTransactionUpdate(
    id,
    bankTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bankTransactionRequest** | **BankTransactionRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BankTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Invalid input, or &#x60;excluded: true&#x60; was refused because the bank transaction is posted to a journal entry beyond its feed journal or shares one with a Brex record. The reason is in &#x60;error&#x60;. |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createAccount**
> BankAccount createAccount(bankAccountRequest)

Create a new bank account

### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    BankAccountRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let bankAccountRequest: BankAccountRequest; //

const { status, data } = await apiInstance.createAccount(
    bankAccountRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bankAccountRequest** | **BankAccountRequest**|  | |


### Return type

**BankAccount**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createBankTransaction**
> BankTransaction createBankTransaction(bankTransactionRequest)

Create a new bank transaction

### Example

```typescript
import {
    CashManagementApi,
    Configuration,
    BankTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let bankTransactionRequest: BankTransactionRequest; //

const { status, data } = await apiInstance.createBankTransaction(
    bankTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bankTransactionRequest** | **BankTransactionRequest**|  | |


### Return type

**BankTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listAccounts**
> PaginatedBankAccountList listAccounts()

         Retrieve a paginated list of bank accounts.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, deleted records will have is_deleted=true         and include deletion metadata (deleted_at timestamp).          Supports sorting by all returned fields:         - name, -name (account name)         - nickname, -nickname (account nickname)         - type, -type (account type)         - status, -status (account status)         - currency, -currency (account currency)         - external_account_id, -external_account_id (external account ID)         - institution_id, -institution_id (institution ID)         - source, -source (account source)         - current_balance, -current_balance (current balance)         - available_balance, -available_balance (available balance)         - created_at, -created_at (creation date)         - last_modified_at, -last_modified_at (last modified date)         - account_type, -account_type (chart account type)         - account_subtype, -account_subtype (chart account subtype)         - account_cashflow_classification, -account_cashflow_classification (cashflow classification)         - type_name, -type_name (human-readable account type)         - subtype_name, -subtype_name (human-readable account subtype)         - cashflow_classification_name, -cashflow_classification_name (human-readable cashflow classification)         - entity_name, -entity_name (entity name)         - department, -department (department name)         - id, -id (account ID)         - account_id, -account_id (UUID account ID)         

### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let chartOfAccountsAccount: number; //Filter bank accounts by their linked chart of accounts account ID (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listAccounts(
    chartOfAccountsAccount,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **chartOfAccountsAccount** | [**number**] | Filter bank accounts by their linked chart of accounts account ID | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedBankAccountList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listBankTransactions**
> PaginatedBankTransactionList listBankTransactions()

         Retrieve a paginated list of bank transactions with optional filtering.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, deleted records will have is_deleted=true         and include deletion metadata (deleted_at timestamp).         

### Example

```typescript
import {
    CashManagementApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new CashManagementApi(configuration);

let excludeBank: Array<number>; //Hide bank transactions on these bank accounts. (optional) (default to undefined)
let excludeDrafts: boolean; //If true, hide bank transactions that have a pending cash-application DraftQueue attached (match drafts or categorize drafts). Default false. (optional) (default to undefined)
let excludeQ: Array<string>; //Hide bank transactions whose description or merchant name contains this text. (optional) (default to undefined)
let excludeQDirection: 'incoming' | 'outgoing'; //Limit exclude_q to withdrawals (outgoing) or deposits (incoming). Omit for both. (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let proposalKind: string; //Comma-separated cash-application suggestion kinds: label, rule, transfer, bill, invoice. Keeps bank transactions with a pending suggestion of one of these kinds. Unknown values are ignored. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)
let usageStatus: string; //Comma-separated usage statuses to keep: open, partially_used, fully_used. A row with a linked journal and no recorded usage counts as fully_used. Unknown values are ignored. (optional) (default to undefined)

const { status, data } = await apiInstance.listBankTransactions(
    excludeBank,
    excludeDrafts,
    excludeQ,
    excludeQDirection,
    includeDeleted,
    limit,
    offset,
    proposalKind,
    skipCount,
    usageStatus
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **excludeBank** | **Array&lt;number&gt;** | Hide bank transactions on these bank accounts. | (optional) defaults to undefined|
| **excludeDrafts** | [**boolean**] | If true, hide bank transactions that have a pending cash-application DraftQueue attached (match drafts or categorize drafts). Default false. | (optional) defaults to undefined|
| **excludeQ** | **Array&lt;string&gt;** | Hide bank transactions whose description or merchant name contains this text. | (optional) defaults to undefined|
| **excludeQDirection** | [**&#39;incoming&#39; | &#39;outgoing&#39;**]**Array<&#39;incoming&#39; &#124; &#39;outgoing&#39;>** | Limit exclude_q to withdrawals (outgoing) or deposits (incoming). Omit for both. | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **proposalKind** | [**string**] | Comma-separated cash-application suggestion kinds: label, rule, transfer, bill, invoice. Keeps bank transactions with a pending suggestion of one of these kinds. Unknown values are ignored. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|
| **usageStatus** | [**string**] | Comma-separated usage statuses to keep: open, partially_used, fully_used. A row with a linked journal and no recorded usage counts as fully_used. Unknown values are ignored. | (optional) defaults to undefined|


### Return type

**PaginatedBankTransactionList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

