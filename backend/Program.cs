var Builder = WebApplication.CreateBuilder(args);

var App = Builder.Build();




/// Endp0ints
App.MapGet("/hello", () => "Hello!");
///

App.Run();