using HttpResponseHandler.Services;
using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler
{
    internal class Program
    {
        static void Main(string[] args)
        {
            HttpResponseService service = new HttpResponseService();

            bool running = true;

            while (running)
            {
                Console.WriteLine();
                Console.WriteLine("========================================");
                Console.WriteLine("      HTTP RESPONSE HANDLING SYSTEM");
                Console.WriteLine("========================================");

                Console.WriteLine("1. Simulate Successful Response");
                Console.WriteLine("2. Simulate Redirection Response");
                Console.WriteLine("3. Simulate Client-Side Error");
                Console.WriteLine("4. Simulate Server-Side Error");
                Console.WriteLine("5. Enter Custom HTTP Status Code");
                Console.WriteLine("6. Display Request History");
                Console.WriteLine("7. Display Response Statistics");
                Console.WriteLine("8. Exit");

                Console.Write("\nEnter your choice: ");

                string? input = Console.ReadLine();

                if (!int.TryParse(input, out int choice))
                {
                    Console.WriteLine("Please enter a valid menu number.");
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        Console.WriteLine("\nAvailable Successful Status Codes:");
                        Console.WriteLine("200 - OK");
                        Console.WriteLine("201 - Created");
                        Console.WriteLine("202 - Accepted");
                        Console.WriteLine("204 - No Content");

                        ProcessCategory(service, "Success");
                        break;

                    case 2:
                        Console.WriteLine("\nAvailable Redirection Status Codes:");
                        Console.WriteLine("301 - Moved Permanently");
                        Console.WriteLine("302 - Found");
                        Console.WriteLine("303 - See Other");
                        Console.WriteLine("304 - Not Modified");
                        Console.WriteLine("307 - Temporary Redirect");
                        Console.WriteLine("308 - Permanent Redirect");

                        ProcessCategory(service, "Redirection");
                        break;

                    case 3:
                        Console.WriteLine("\nAvailable Client-Side Error Codes:");
                        Console.WriteLine("400 - Bad Request");
                        Console.WriteLine("401 - Unauthorized");
                        Console.WriteLine("403 - Forbidden");
                        Console.WriteLine("404 - Not Found");
                        Console.WriteLine("405 - Method Not Allowed");
                        Console.WriteLine("408 - Request Timeout");
                        Console.WriteLine("409 - Conflict");
                        Console.WriteLine("422 - Unprocessable Content");
                        Console.WriteLine("429 - Too Many Requests");

                        ProcessCategory(service, "Client");
                        break;

                    case 4:
                        Console.WriteLine("\nAvailable Server-Side Error Codes:");
                        Console.WriteLine("500 - Internal Server Error");
                        Console.WriteLine("501 - Not Implemented");
                        Console.WriteLine("502 - Bad Gateway");
                        Console.WriteLine("503 - Service Unavailable");
                        Console.WriteLine("504 - Gateway Timeout");

                        ProcessCategory(service, "Server");
                        break;

                    case 5:
                        Console.Write("\nEnter any HTTP status code: ");

                        string? customInput = Console.ReadLine();

                        if (int.TryParse(customInput, out int customCode))
                        {
                            string url = GetRequestUrl(customCode);
                            ProcessRequest(service, customCode, url);
                        }
                        else
                        {
                            Console.WriteLine("Invalid status code.");
                        }

                        break;

                    case 6:
                        service.DisplayRequestHistory();
                        break;

                    case 7:
                        service.DisplayStatistics();
                        break;

                    case 8:
                        running = false;
                        Console.WriteLine("\nThank you for using HTTP Response Handling System.");
                        break;

                    default:
                        Console.WriteLine("Invalid choice. Please select 1 to 8.");
                        break;
                }
            }
        }

        // Read a status code for the selected category
        static void ProcessCategory(
            HttpResponseService service,
            string category)
        {
            Console.Write("\nEnter the status code: ");

            string? input = Console.ReadLine();

            if (!int.TryParse(input, out int statusCode))
            {
                Console.WriteLine("Please enter a valid number.");
                return;
            }

            bool validCode = category switch
            {
                "Success" => statusCode is 200 or 201 or 202 or 204,

                "Redirection" => statusCode is 301 or 302 or 303
                    or 304 or 307 or 308,

                "Client" => statusCode is 400 or 401 or 403 or 404
                    or 405 or 408 or 409 or 422 or 429,

                "Server" => statusCode is 500 or 501 or 502 or 503 or 504,

                _ => false
            };

            if (!validCode)
            {
                Console.WriteLine("That status code does not belong to this category.");
                return;
            }

            string url = GetRequestUrl(statusCode);

            ProcessRequest(service, statusCode, url);
        }

        // Process the request and handle all exceptions
        static void ProcessRequest(
            HttpResponseService service,
            int statusCode,
            string requestUrl)
        {
            try
            {
                Console.WriteLine("\nProcessing HTTP request...");

                ApiResponse? response =
                    service.HandleResponse(statusCode, requestUrl);

                if (response != null)
                {
                    service.DisplayResponse(response);
                }
            }

            // Exception filters for important status codes
            catch (UnauthorizedException ex) when (ex.StatusCode == 401)
            {
                DisplayHttpException("AUTHENTICATION ERROR", ex);
            }

            catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
            {
                DisplayHttpException("RATE LIMIT ERROR", ex);
            }

            catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
            {
                DisplayHttpException("TEMPORARY SERVER ERROR", ex);
            }

            catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
            {
                DisplayHttpException("GATEWAY TIMEOUT ERROR", ex);
            }

            // Other specific client-side exceptions
            catch (BadRequestException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (ForbiddenException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (NotFoundException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (MethodNotAllowedException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (RequestTimeoutException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (ConflictException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            catch (UnprocessableContentException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            // Other specific server-side exceptions
            catch (InternalServerErrorException ex)
            {
                DisplayHttpException("SERVER-SIDE ERROR", ex);
            }

            catch (HttpResponseHandler.Exceptions.NotImplementedException ex)
            {
                DisplayHttpException("SERVER-SIDE ERROR", ex);
            }

            catch (BadGatewayException ex)
            {
                DisplayHttpException("SERVER-SIDE ERROR", ex);
            }

            // Redirection exception
            catch (RedirectionException ex)
            {
                Console.WriteLine();
                Console.WriteLine("========================================");
                Console.WriteLine("          REDIRECTION RESPONSE");
                Console.WriteLine("========================================");

                Console.WriteLine("Request URL  : " + ex.RequestUrl);
                Console.WriteLine("Status Code  : " + ex.StatusCode);
                Console.WriteLine("Status Name  : " + ex.StatusName);
                Console.WriteLine("Redirect URL : " + ex.RedirectUrl);
                Console.WriteLine("Message      : " + ex.Message);

                if (ex.StatusCode == 307 || ex.StatusCode == 308)
                {
                    Console.WriteLine(
                        "HTTP Method  : " + ex.RequestMethod + " (preserved)");
                }

                Console.WriteLine("========================================");
            }

            // General client-side exception
            catch (ClientErrorException ex)
            {
                DisplayHttpException("CLIENT-SIDE ERROR", ex);
            }

            // General server-side exception
            catch (ServerErrorException ex)
            {
                DisplayHttpException("SERVER-SIDE ERROR", ex);
            }

            // Base custom exception
            catch (HttpResponseException ex)
            {
                DisplayHttpException("HTTP RESPONSE ERROR", ex);
            }

            // Unsupported status code
            catch (ArgumentOutOfRangeException ex)
            {
                Console.WriteLine("\nUNSUPPORTED STATUS CODE");
                Console.WriteLine(ex.Message);
            }

            // General exception
            catch (Exception ex)
            {
                Console.WriteLine("\nUNEXPECTED ERROR");
                Console.WriteLine(ex.Message);
            }

            // This block executes whether the request succeeds or fails
            finally
            {
                var stats = service.GetResponseStatistics();

                Console.WriteLine();
                Console.WriteLine("Request execution completed.");
                Console.WriteLine("Execution Timestamp : " + DateTime.Now);
                Console.WriteLine("Total Requests      : " + stats.TotalRequests);
                Console.WriteLine("----------------------------------------");
            }
        }

        // Display custom exception details
        static void DisplayHttpException(
            string heading,
            HttpResponseException ex)
        {
            Console.WriteLine();
            Console.WriteLine("========================================");
            Console.WriteLine("          " + heading);
            Console.WriteLine("========================================");

            Console.WriteLine("Request URL : " + ex.RequestUrl);
            Console.WriteLine("Status Code : " + ex.StatusCode);
            Console.WriteLine("Status Name : " + ex.StatusName);
            Console.WriteLine("Exception   : " + ex.GetType().Name);
            Console.WriteLine("Message     : " + ex.Message);
            Console.WriteLine("Timestamp   : " + ex.Timestamp);

            Console.WriteLine("========================================");
        }

        // Select a suitable URL for each status code
        static string GetRequestUrl(int statusCode)
        {
            return statusCode switch
            {
                200 => "/api/profile",
                201 => "/api/users",
                202 => "/api/orders",
                204 => "/api/logout",

                301 or 302 or 303 or 304 or 307 or 308
                    => "/api/v1/profile",

                400 => "/api/register",
                401 => "/api/login",
                403 => "/api/admin/dashboard",
                404 => "/api/products/999",
                405 => "/api/resource",
                408 => "/api/payment",
                409 => "/api/users/register",
                422 => "/api/registration",
                429 => "/api/search",

                500 => "/api/database",
                501 => "/api/feature",
                502 => "/api/external-service",
                503 => "/api/reports",
                504 => "/api/gateway",

                _ => "/api/custom-resource"
            };
        }
    }
}