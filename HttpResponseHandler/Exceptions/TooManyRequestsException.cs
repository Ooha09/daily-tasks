namespace HttpResponseHandler.Exceptions
{
    public class TooManyRequestsException : ClientErrorException
    {
        public TooManyRequestsException(string url)
            : base(429, "Too Many Requests", url,
                "You have exceeded the maximum request limit.")
        {
        }
    }
}