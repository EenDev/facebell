<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="help.aspx.cs" Inherits="FaceBell.friends" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>FACEBELL - FRIENDS</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="help.js" type="text/javascript"></script>
    <script src="https://kit.fontawesome.com/d0ae8a3991.js" crossorigin="anonymous"></script>
    <link href="help.css" type="text/css" rel="stylesheet" />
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
                    <h1 id="header1" class="header1" style="margin-bottom: 10px; margin-top: 80px">HOW CAN WE HELP?</h1>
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
                    <h1 style="width:100%;text-align:center">SELECT A TOPIC AND SHARE YOUR THOUGHTS</h1>
                    <div class="feedback-options">
                        <form>
                          <label for="like">
                            <input type="radio" id="like" name="feedback" value="like"> Something I really like about this App
                          </label>
                          <label for="dislike">
                            <input type="radio" id="dislike" name="feedback" value="dislike"> Something is wrong with this App
                          </label>
                          <label for="wish">
                            <input type="radio" id="wish" name="feedback" value="wish"> Something I wish this App had
                          </label>
                        </form>
                      </div>
                      
                </div>
            </div>
        </div>
    </form>
</body>
</html>
