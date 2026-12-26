namespace HttpResponseHandler.Exceptions
{
    public class UnprocessableContentException : ClientErrorException
    {
        public UnprocessableContentException(string url)
            : base(422, "Unprocessable Content", url,
                "The request contains valid syntax but invalid field values.")
        {
        }
    }
}