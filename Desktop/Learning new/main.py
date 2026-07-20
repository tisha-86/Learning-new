import requests

response1 = requests.get("https://restcountries.com/v3.1/name/Bangladesh")
data = response1.json()

country = data[5]
print("Name is:", country["name"]["common"])
print("Capital is:", country["capital"][0])
print("Region is:", country["region"])