namespace HttpResponseHandler.Exceptions
{
    public class MethodNotAllowedException : ClientErrorException
    {
        public MethodNotAllowedException(string url)
            : base(405, "Method Not Allowed", url,
                "The requested HTTP method is not allowed.")
        {
        }
    }
}