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
                    <h2 class="header1" style="margin-bottom: 20px;">Please Contact us!</h2>
                    <div class="container">
                        <div class="box">
                            <h2>Call Us</h2>
                            <p>For any inquiries, call us at:</p>
                            <p>+1 (123) 456-7890</p>
                        </div>
                        <div class="box">
                            <h2>Email Us</h2>
                            <p>For any questions, email us at:</p>
                            <p><a href="mailto:info@example.com">info@facebell.com</a></p>
                        </div>
                    </div>
                    <h1 style="width:100%;text-align:center">Rate Us!</h1>

                    <div class="rating">
                        <input type="radio" id="star5" name="rating" value="5">
                        <label for="star5"></label>
                        <input type="radio" id="star4" name="rating" value="4">
                        <label for="star4"></label>
                        <input type="radio" id="star3" name="rating" value="3">
                        <label for="star3"></label>
                        <input type="radio" id="star2" name="rating" value="2">
                        <label for="star2"></label>
                        <input type="radio" id="star1" name="rating" value="1">
                        <label for="star1"></label>
                    </div>
            
                    <a class="button">SUBMIT</a>
                </div>
                <div class="part">
                    <div class="wrapper">
                        <h1 style="width:100%;text-align:center">SELECT A TOPIC AND SHARE YOUR THOUGHTS</h1>
                        <div class="box">
                            <input type="radio" name="select" id="option-1">
                            <input type="radio" name="select" id="option-2">
                            <input type="radio" name="select" id="option-3">
                            <label for="option-1" class="option-1">
                                <div class="dot"></div>
                                <div class="text">something is wrong with the app</div>
                            </label>
                            <label for="option-2" class="option-2">
                                <div class="dot"></div>
                                <div class="text">something i really like about the app</div>
                            </label>
                            <label for="option-3" class="option-3">
                                <div class="dot"></div>
                                <div class="text">something i wish this app had</div>
                            </label>
                            <form contenteditable="true" action="#0">
                                <textarea name="feedback" class="textbox01" placeholder="Describe your feedback"></textarea>
                                <a class="button">SUBMIT</a>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</body>
</html>
