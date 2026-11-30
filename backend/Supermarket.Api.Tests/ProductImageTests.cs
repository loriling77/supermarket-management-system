using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Supermarket.Api.Controllers;
using Supermarket.Api.Data;
using Supermarket.Api.Dtos;
using Supermarket.Api.Models;
using Xunit;

namespace Supermarket.Api.Tests;

public class ProductImageTests
{
    [Fact]
    public async Task ImageIsSavedWithProductAndSurvivesEditsUntilReplaced()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString()).Options;
        await using var db = new AppDbContext(options);
        var controller = new ProductController(db);
        var request = new ProductRequestDto { ProductName = "Milk", CategoryId = 1, ManufactureId = 1,
            Price = 2, Count = 4, ImageBytes = [0xff, 0xd8, 0xff, 0x11, 0xff, 0xd9] };
        var created = Assert.IsType<CreatedAtActionResult>((await controller.AddProduct(request)).Result);
        var product = Assert.IsType<Product>(created.Value);
        var original = product.ImageBytes;
        var version = product.ImageVersion;
        Assert.NotNull(version);

        request.Count = 3;
        request.ImageBytes = null;
        await controller.UpdateProduct(product.Id, request);
        var photo = Assert.IsType<FileContentResult>(await controller.GetImage(product.Id));
        Assert.Equal(original, photo.FileContents);
        Assert.Equal(version, product.ImageVersion);

        request.ImageBytes = [1, 2, 3];
        Assert.IsType<BadRequestObjectResult>((await controller.UpdateProduct(product.Id, request)).Result);
        Assert.Equal(version, product.ImageVersion);

        request.ImageBytes = [0xff, 0xd8, 0xff, 0x22, 0xff, 0xd9];
        await controller.UpdateProduct(product.Id, request);
        Assert.NotEqual(version, product.ImageVersion);
        Assert.Equal(request.ImageBytes, Assert.IsType<FileContentResult>(await controller.GetImage(product.Id)).FileContents);
    }
}
