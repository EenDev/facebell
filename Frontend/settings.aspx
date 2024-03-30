<%@ Page Language="C#" AutoEventWireup="true" CodeBehind="settings.aspx.cs" Inherits="FaceBell.friends" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <title>FACEBELL - SETTINGS</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="settings.js" type="text/javascript"></script>
    <script src="https://kit.fontawesome.com/d0ae8a3991.js" crossorigin="anonymous"></script>
    <link href="settings.css" type="text/css" rel="stylesheet" />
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
                    <h1 id="header" class="header1" style="margin-bottom: 10px; margin-top: 100px">DELETE ACCOUNT</h1>
                    <h2 class="header1" style="margin-bottom: 10px;">We're sorry to see you leave :(</h2>
                    <h2 class="header1" style="margin-bottom: 20px;">please provide us feedback to  help us grow facebell</h2>
                    <div class="container">
                        <div class="delete-account-section">

                            <div class="input-holder">
                                <input type="text" class="textbox" placeholder="EMAIL" required/>
                                <input type="password" class="textbox" placeholder="PASSWORD" required/>
                            </div>

                            <a class="button" style="margin-top: 50px;">Yes, Delete my Account</a>
                            <div class="table-wrapper">
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </form>
</body>
</html>
