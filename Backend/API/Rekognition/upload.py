try:
      import boto3
      import sys
      import os

      # ARG1 IS IMG URL, ARG2 IS NAME OF IMAGE
      def uploadImage(arg1, arg2):
            
            s3 = boto3.resource('s3',aws_access_key_id=os.environ["ACCESS"], aws_secret_access_key= os.environ["SECRET"])

            # Get list of objects for indexing
            images=[str(arg1),str(arg2)]

            # code to upload image from images array to s3 bucket (amazon database)      
            _file = open(arg1,'rb')
            object = s3.Object('apsc103images', 'index/' + arg2)
            ret = object.put(
                  Body=_file,
                  Metadata={
                        'FullName':arg1,
                        'Path':arg1
                  }
            )
            # test if successful
            print("Successfully Uploaded Friend")
            sys.stdout.flush()      
            
            # DEPRECATED CODE COULD BE USED IF SEVERAL IMAGES NEEDS TO BE UPLOADED TO S3 BUCKET
            # for image in images:
            #       file = open(image[0],'rb')
            #       object = s3.Object('apsc103images','index/'+ image[0])
            #       ret = object.put(Body=file,
            #                         Metadata={'FullName':image[1]})
                  
            #       print("python script has run on the website")


      uploadImage(sys.argv[1], sys.argv[2])
except Exception as e:
    print(0)
    print(e)