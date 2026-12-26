using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Services
{
    public class HttpResponseService
    {
        // Static counters
        private static int totalRequests = 0;
        private static int successfulResponses = 0;
        private static int redirectionResponses = 0;
        private static int clientErrors = 0;
        private static int serverErrors = 0;

        // Store request history
        private static List<string> requestHistory = new List<string>();

        private const string DefaultUrl = "/api/resource";

        // Process a request using a default status code
        public ApiResponse? ProcessRequest()
        {
            return HandleResponse(200, DefaultUrl);
        }

        // Process a request using the supplied status code and URL
        public ApiResponse? ProcessRequest(int statusCode, string url)
        {
            return HandleResponse(statusCode, url);
        }

        // Main method to handle HTTP status codes
        public ApiResponse? HandleResponse(int statusCode)
        {
            return HandleResponse(statusCode, DefaultUrl);
        }

        public ApiResponse? HandleResponse(int statusCode, string requestUrl)
        {
            totalRequests++;

            try
            {
                switch (statusCode)
                {
                    // SUCCESSFUL RESPONSES
                    case 200:
                        successfulResponses++;
                        AddHistory(statusCode, "Success", requestUrl);

                        return CreateResponse(
                            200,
                            "OK",
                            "Request processed successfully.",
                            new { Result = "Profile information loaded" });

                    case 201:
                        successfulResponses++;
                        AddHistory(statusCode, "Success", requestUrl);

                        return CreateResponse(
                            201,
                            "Created",
                            "A new resource was created successfully.",
                            new { ResourceId = 101 });

                    case 202:
                        successfulResponses++;
                        AddHistory(statusCode, "Success", requestUrl);

                        return CreateResponse(
                            202,
                            "Accepted",
                            "The request has been accepted for processing.",
                            new { Processing = "In Progress" });

                    case 204:
                        successfulResponses++;
                        AddHistory(statusCode, "Success", requestUrl);

                        return CreateResponse(
                            204,
                            "No Content",
                            "The request was successful. No content is returned.",
                            null);

                    // REDIRECTION RESPONSES
                    case 301:
                        redirectionResponses++;
                        AddHistory(statusCode, "Redirection", requestUrl);

                        throw new MovedPermanentlyException(
                            requestUrl, "/api/v2/profile");

                    case 302:
                        redirectionResponses++;
                        AddHistory(statusCode, "Redirection", requestUrl);

                        throw new FoundRedirectException(
                            requestUrl, "/api/new-location");

                    case 303:
                        redirectionResponses++;
                        AddHistory(statusCode, "Redirection", requestUrl);

                        throw new SeeOtherException(
                            requestUrl, "/api/other-resource");

                    case 304:
                        redirectionResponses++;
                        AddHistory(statusCode, "Cached Response", requestUrl);

                        return CreateResponse(
                            304,
                            "Not Modified",
                            "The resource has not changed. Reusing cached response.",
                            new { CachedData = "Previously stored profile data" });

                    case 307:
                        redirectionResponses++;
                        AddHistory(statusCode, "Redirection", requestUrl);

                        throw new TemporaryRedirectException(
                            requestUrl, "/api/temporary-location");

                    case 308:
                        redirectionResponses++;
                        AddHistory(statusCode, "Redirection", requestUrl);

                        throw new PermanentRedirectException(
                            requestUrl, "/api/permanent-location");

                    // CLIENT-SIDE ERRORS
                    case 400:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new BadRequestException(requestUrl);

                    case 401:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new UnauthorizedException(requestUrl);

                    case 403:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new ForbiddenException(requestUrl);

                    case 404:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new NotFoundException(requestUrl);

                    case 405:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new MethodNotAllowedException(requestUrl);

                    case 408:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new RequestTimeoutException(requestUrl);

                    case 409:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new ConflictException(requestUrl);

                    case 422:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new UnprocessableContentException(requestUrl);

                    case 429:
                        clientErrors++;
                        AddHistory(statusCode, "Client Error", requestUrl);
                        throw new TooManyRequestsException(requestUrl);

                    // SERVER-SIDE ERRORS
                    case 500:
                        serverErrors++;
                        AddHistory(statusCode, "Server Error", requestUrl);
                        throw new InternalServerErrorException(requestUrl);

                    case 501:
                        serverErrors++;
                        AddHistory(statusCode, "Server Error", requestUrl);

                        throw new HttpResponseHandler.Exceptions.NotImplementedException(
                            requestUrl);

                    case 502:
                        serverErrors++;
                        AddHistory(statusCode, "Server Error", requestUrl);
                        throw new BadGatewayException(requestUrl);

                    case 503:
                        serverErrors++;
                        AddHistory(statusCode, "Server Error", requestUrl);
                        throw new ServiceUnavailableException(requestUrl);

                    case 504:
                        serverErrors++;
                        AddHistory(statusCode, "Server Error", requestUrl);
                        throw new GatewayTimeoutException(requestUrl);

                    default:
                        AddHistory(statusCode, "Unsupported Status Code", requestUrl);

                        throw new ArgumentOutOfRangeException(
                            nameof(statusCode),
                            "Unsupported HTTP status code: " + statusCode);
                }
            }
            catch
            {
                // Demonstrates exception rethrowing.
                // The original exception is passed to Program.cs.
                throw;
            }
        }

        // Create a successful or cached response record
        private ApiResponse CreateResponse(
            int statusCode,
            string statusName,
            string message,
            object? data)
        {
            return new ApiResponse(
                statusCode,
                statusName,
                message,
                data,
                DateTime.Now);
        }

        // Validate a request
        public void ValidateRequest(bool isValid = true)
        {
            if (!isValid)
            {
                throw new BadRequestException("/api/register");
            }

            Console.WriteLine("Request validation successful.");
        }

        // Check whether the user has an authentication token
        public void AuthenticateUser(bool hasToken = true)
        {
            if (!hasToken)
            {
                throw new UnauthorizedException("/api/login");
            }

            Console.WriteLine("User authentication successful.");
        }

        // Check whether the user has permission
        public void AuthorizeUser(bool isAdmin = true)
        {
            if (!isAdmin)
            {
                throw new ForbiddenException("/api/admin/dashboard");
            }

            Console.WriteLine("User authorization successful.");
        }

        // Find a requested resource
        public void FindResource(bool resourceExists = true)
        {
            try
            {
                if (!resourceExists)
                {
                    throw new NotFoundException("/api/resource/invalid-id");
                }

                Console.WriteLine("Resource found successfully.");
            }
            catch (NotFoundException)
            {
                Console.WriteLine("Resource search failed. Rethrowing exception.");
                throw;
            }
        }

        // Handle a redirection request
        public void RedirectRequest(int statusCode = 301)
        {
            HandleResponse(statusCode, "/api/v1/profile");
        }

        // Display successful response details
        public void DisplayResponse(ApiResponse response)
        {
            Console.WriteLine();
            Console.WriteLine("========================================");
            Console.WriteLine("             HTTP RESPONSE");
            Console.WriteLine("========================================");

            Console.WriteLine("Status Code : " + response.StatusCode);
            Console.WriteLine("Status Name : " + response.StatusName);
            Console.WriteLine("Message     : " + response.Message);
            Console.WriteLine("Data        : " + (response.Data?.ToString() ?? "No Content"));
            Console.WriteLine("Timestamp   : " + response.Timestamp);

            Console.WriteLine("========================================");
        }

        // Add a request to history
        private void AddHistory(int code, string category, string url)
        {
            requestHistory.Add(
                $"Code: {code} | Category: {category} | URL: {url} | Time: {DateTime.Now}");
        }

        // Display request history
        public void DisplayRequestHistory()
        {
            Console.WriteLine();
            Console.WriteLine("========== REQUEST HISTORY ==========");

            if (requestHistory.Count == 0)
            {
                Console.WriteLine("No requests have been processed.");
                return;
            }

            foreach (string item in requestHistory)
            {
                Console.WriteLine(item);
            }
        }

        // Return response statistics as a named tuple
        public (
            int TotalRequests,
            int SuccessfulResponses,
            int RedirectionResponses,
            int ClientSideErrors,
            int ServerSideErrors
        ) GetResponseStatistics()
        {
            return (
                totalRequests,
                successfulResponses,
                redirectionResponses,
                clientErrors,
                serverErrors
            );
        }

        // Display response statistics
        public void DisplayStatistics()
        {
            var stats = GetResponseStatistics();

            Console.WriteLine();
            Console.WriteLine("========================================");
            Console.WriteLine("          RESPONSE STATISTICS");
            Console.WriteLine("========================================");

            Console.WriteLine("Total Requests        : " + stats.TotalRequests);
            Console.WriteLine("Successful Responses  : " + stats.SuccessfulResponses);
            Console.WriteLine("Redirection Responses : " + stats.RedirectionResponses);
            Console.WriteLine("Client-Side Errors    : " + stats.ClientSideErrors);
            Console.WriteLine("Server-Side Errors    : " + stats.ServerSideErrors);

            Console.WriteLine("========================================");
        }
    }
}