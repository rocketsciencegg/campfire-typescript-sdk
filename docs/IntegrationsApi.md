# IntegrationsApi

All URIs are relative to *https://api.meetcampfire.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**integrationsApiV1WebhookCreate**](#integrationsapiv1webhookcreate) | **POST** /integrations/api/v1/webhook | Create Webhook|
|[**integrationsApiV1WebhookDestroy**](#integrationsapiv1webhookdestroy) | **DELETE** /integrations/api/v1/webhook/{id} | Delete Webhook|
|[**integrationsApiV1WebhookEventsList**](#integrationsapiv1webhookeventslist) | **GET** /integrations/api/v1/webhook/{id}/events | List Webhook Events|
|[**integrationsApiV1WebhookList**](#integrationsapiv1webhooklist) | **GET** /integrations/api/v1/webhook | List Webhooks|
|[**integrationsApiV1WebhookPartialUpdate**](#integrationsapiv1webhookpartialupdate) | **PATCH** /integrations/api/v1/webhook/{id} | Partial Update Webhook|
|[**integrationsApiV1WebhookRetrieve**](#integrationsapiv1webhookretrieve) | **GET** /integrations/api/v1/webhook/{id} | Retrieve Webhook|
|[**integrationsApiV1WebhookUpdate**](#integrationsapiv1webhookupdate) | **PUT** /integrations/api/v1/webhook/{id} | Update Webhook|

# **integrationsApiV1WebhookCreate**
> Webhook integrationsApiV1WebhookCreate(webhookRequest)


### Example

```typescript
import {
    IntegrationsApi,
    Configuration,
    WebhookRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let webhookRequest: WebhookRequest; //

const { status, data } = await apiInstance.integrationsApiV1WebhookCreate(
    webhookRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookRequest** | **WebhookRequest**|  | |


### Return type

**Webhook**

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

# **integrationsApiV1WebhookDestroy**
> integrationsApiV1WebhookDestroy()


### Example

```typescript
import {
    IntegrationsApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.integrationsApiV1WebhookDestroy(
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

# **integrationsApiV1WebhookEventsList**
> Array<WebhookEvent> integrationsApiV1WebhookEventsList()


### Example

```typescript
import {
    IntegrationsApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.integrationsApiV1WebhookEventsList(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Array<WebhookEvent>**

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

# **integrationsApiV1WebhookList**
> Array<Webhook> integrationsApiV1WebhookList()


### Example

```typescript
import {
    IntegrationsApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

const { status, data } = await apiInstance.integrationsApiV1WebhookList();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<Webhook>**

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

# **integrationsApiV1WebhookPartialUpdate**
> Webhook integrationsApiV1WebhookPartialUpdate()


### Example

```typescript
import {
    IntegrationsApi,
    Configuration,
    PatchedWebhookRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let id: number; // (default to undefined)
let patchedWebhookRequest: PatchedWebhookRequest; // (optional)

const { status, data } = await apiInstance.integrationsApiV1WebhookPartialUpdate(
    id,
    patchedWebhookRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedWebhookRequest** | **PatchedWebhookRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Webhook**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **integrationsApiV1WebhookRetrieve**
> Webhook integrationsApiV1WebhookRetrieve()


### Example

```typescript
import {
    IntegrationsApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.integrationsApiV1WebhookRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Webhook**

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

# **integrationsApiV1WebhookUpdate**
> Webhook integrationsApiV1WebhookUpdate(webhookRequest)


### Example

```typescript
import {
    IntegrationsApi,
    Configuration,
    WebhookRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new IntegrationsApi(configuration);

let id: number; // (default to undefined)
let webhookRequest: WebhookRequest; //

const { status, data } = await apiInstance.integrationsApiV1WebhookUpdate(
    id,
    webhookRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **webhookRequest** | **WebhookRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Webhook**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

