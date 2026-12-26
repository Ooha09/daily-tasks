namespace HttpResponseHandler.Exceptions
{
    public class SeeOtherException : RedirectionException
    {
        public SeeOtherException(string requestUrl, string redirectUrl)
            : base(
                303,
                "See Other",
                requestUrl,
                redirectUrl,
                "See the requested resource at the new location.")
        {
        }
    }
}