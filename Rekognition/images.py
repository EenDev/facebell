import boto3

# ARG1 IS IMG URL, ARG2 IS NAME OF IMAGE
def uploadImage(arg1, arg2):
      
      s3 = boto3.resource('s3')

      # Get list of objects for indexing
      images=[arg1,arg2]

     
      # code to upload image from images array to s3 bucket (amazon database)      
      file = open(images[0],'rb')
      object = s3.Object('apsc103images','index/'+ images[0])
      ret = object.put(Body=file,
      Metadata={'FullName':images[1]})
      # test if successful
      print("python has run on website")
      
      # DEPRECATED CODE COULD BE USED IF SEVERAL IMAGES NEEDS TO BE UPLOADED TO S3 BUCKET
      # for image in images:
      #       file = open(image[0],'rb')
      #       object = s3.Object('apsc103images','index/'+ image[0])
      #       ret = object.put(Body=file,
      #                         Metadata={'FullName':image[1]})
            
      #       print("python script has run on the website")