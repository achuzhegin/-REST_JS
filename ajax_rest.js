function success(data) {
  $("#result").html(data.location.value);
  // console.log(data);
}

$(document).ready(function () {
  $("form").submit(function (event) {
    var formData = {
      query: $("#ip").val(),
    };
    var url =
      "https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address?ip=";
    var token = "dcf39c14f45c6ce0122ecaed3bc577f5eabcacd4";

    $.ajax({
      type: "GET",
      url: url + formData.query,
      beforeSend: function (xhr) {
        xhr.setRequestHeader("Authorization", "Token " + token);
      },
      // context: document.body,
      // success: success( data, textStatus, XHR),
      data: "",
      dataType: "json",
      encode: true,
      success: function (data) {
        success(data);
      },
    }).done(function (result) {
      // console.log(result);
    });

    event.preventDefault();
  });
});
