try:
    import boto3
    import io
    import sys
    from PIL import Image
    import os

    rekognition = boto3.client('rekognition', region_name='us-east-1',aws_access_key_id=os.environ["ACCESS"], aws_secret_access_key= os.environ["SECRET"])
    dynamodb = boto3.client('dynamodb', region_name='us-east-1',aws_access_key_id=os.environ["ACCESS"], aws_secret_access_key= os.environ["SECRET"])

    # CHANGE IMAGE PATH TO GIVEN PATH FROM WEBSITE
    image_path = sys.argv[1]

    image = Image.open(image_path)
    stream = io.BytesIO()
    image.save(stream,format="PNG")
    image_binary = stream.getvalue()

    response = rekognition.search_faces_by_image(
            CollectionId='facebellcollection',
            Image={'Bytes':image_binary}                                       
            )

    found = False
    for match in response['FaceMatches']:
        #print (match['Face']['FaceId'],match['Face']['Confidence'])
            
        face = dynamodb.get_item(
            TableName='face_recogition',  
            Key={'RekognitionId': {'S': match['Face']['FaceId']}}
            )
        
        if 'Item' in face:
            print(1)
            print(1)
            print (face['Item']['FullName']['S'])
            found = True

    if not found:
        print(1)
        print(0)
except Exception as e:
    print(0)
    print(e)
