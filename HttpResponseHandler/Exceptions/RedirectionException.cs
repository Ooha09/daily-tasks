namespace HttpResponseHandler.Exceptions
{
    public class RedirectionException : HttpResponseException
    {
        public string RedirectUrl { get; set; }

        public string RequestMethod { get; set; }

        public RedirectionException(
            int statusCode,
            string statusName,
            string requestUrl,
            string redirectUrl,
            string message,
            string requestMethod = "GET")
            : base(statusCode, statusName, requestUrl, message)
        {
            RedirectUrl = redirectUrl;
            RequestMethod = requestMethod;
        }
    }
}