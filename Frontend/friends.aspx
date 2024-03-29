<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="friends.aspx.cs" Inherits="FaceBell.friends" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>FACEBELL - FRIENDS</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="friends.js" type="text/javascript"></script>
    <script src="https://kit.fontawesome.com/d0ae8a3991.js" crossorigin="anonymous"></script>
    <link href="friends.css" type="text/css" rel="stylesheet" />
</head>
<body onload="f()">
    <form id="form1" runat="server">
        <div>
            <div class="menu">

                <div class="title">

                    <h1 class="header">FACEBELL</h1>
                    <p class="text">12:17 PM</p>

                </div>

                <div class="item-holder">

                    <a class="item" href="dashboard.aspx">DASHBOARD</a>
                    <a class="item" href="friends.aspx">FRIENDS</a>
                    <a class="item" href="help.aspx">HELP</a>
                    <a class="item" href="settings.aspx"><i class="fa-solid fa-gear"></i></a>

                </div>

            </div>

            <div class="section">
                <div class="part">
                    <h1 id="header1" class="header1" style="margin-bottom: 10px; margin-top: 80px">ADD FRIENDS</h1>
                    <h2 class="header1" style="margin-bottom: 20px;">DRAG AND DROP PICTURE(S) OF YOUR FRIEND</h2>
                    <div class="container">
                        <div class="image-upload-section">
                            <input type="file" id="fileInput" style="display: none" accept="image/*">
                            <label for="fileInput" class="custom-file-upload">
                                <i class="fas fa-cloud-upload-alt"></i>&nbsp Choose Image
                            </label>
                            <div id="imagePreview"></div>
                            <a class="button">SUBMIT</a>
                        </div>
                    </div>
                </div>

                <div class="part">
                    <h1 style="width:100%;text-align:center">FRIENDS LIST</h1>
                    <div class="table-wrapper">
                        <table id="table" name="table" runat="server">
                            <tr class="thead">
                                <td>NAME</td>
                                <td>REMOVE</td>
                            </tr>
                            <tr>
                                <td>KABEER MAKKAR</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>ARSHIA SHIRANIAN</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>IAN BOWDEN</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>SIVAN XU</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>DECLAN SMITH</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr class="thead">
                                <td>NAME</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>KABEER MAKKAR</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>ARSHIA SHIRANIAN</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>IAN BOWDEN</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>SIVAN XU</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                            <tr>
                                <td>DECLAN SMITH</td>
                                <td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </form>
</body>
</html>
