#!/bin/bash

# バケット内を一括削除（オプション）
aws s3 rm s3://react-app-futami/ --recursive --profile default

# outフォルダの内容をアップロード
aws s3 cp ../out s3://react-app-futami/ --recursive --profile default
