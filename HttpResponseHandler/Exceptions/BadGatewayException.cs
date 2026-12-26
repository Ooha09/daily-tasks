namespace HttpResponseHandler.Exceptions
{
    public class BadGatewayException : ServerErrorException
    {
        public BadGatewayException(string url)
            : base(502, "Bad Gateway", url,
                "The upstream server returned an invalid response.")
        {
        }
    }
}