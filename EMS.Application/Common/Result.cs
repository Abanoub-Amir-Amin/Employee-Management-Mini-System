namespace EMS.Application.Common;

public class Result<T>
    where T : class
{
    public bool IsSuccess { get; set; }
    public string? ErrorMessage { get; set; }
    public int StatusCode { get; set; }
    public T? Data { get; set; }

    public static Result<T> Success(int statusCode, T data)
    {
        return new Result<T>
        {
            IsSuccess = true,
            StatusCode = statusCode,
            Data = data,
        };
    }

    public static Result<T> Failure(int statusCode, string errorMessage)
    {
        return new Result<T>
        {
            IsSuccess = false,
            StatusCode = statusCode,
            ErrorMessage = errorMessage,
        };
    }
}
