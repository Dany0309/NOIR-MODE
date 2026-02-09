const products = [
  {
    id: 1,
    title: "Oversized худи с вышивкой",
    brand: "Saint Laurent",
    category: "Женщины",
    price: 32990,
    imageUrl:
      "https://sun9-57.userapi.com/s/v1/ig2/Qk7EPBcbD3_FOHnadhsjZvgaDRKU-CH_ZVmw79ajtYU0OQ-CLgd8SpFVZjg4hXII9R-r60EfjDUziBH9NLLmoxgV.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=zNq3Oe5VEdbDfTC6UyCGLOvyL3uPtLL5yYMjPVxICuc&cs=540x0",
  },
  {
    id: 2,
    title: "Кожаная косуха с ремнём",
    brand: "Balenciaga",
    category: "Женщины",
    price: 45990,
    imageUrl:
      "https://sun9-88.userapi.com/s/v1/ig2/plQ0MJjubQRM9E3dbqURVC3mE9srVaum2wJrRHxqbuWtxBLD7cxD6jQEloAOyX6VUJHUDZ0uC52T6yYDpvK4CVN9.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=5B-aRwiLEV6vFy2w43G80vaHJYhRnDILxu0It_tgMF4&cs=540x0",
  },
  {
    id: 3,
    title: "Шерстяное пальто с поясом",
    brand: "Max Mara",
    category: "Женщины",
    price: 55990,
    imageUrl:
      "https://sun9-22.userapi.com/s/v1/ig2/i4t4OSOEho503JLR09rv4DczDtQc1EyH7mahFZ9ZQEoCq-OEafjJb0lzridm4oeeJG_XEdfzdonFZQpWSUHT6Yeh.jpg?quality=96&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,900x1200&from=bu&u=R6967HdA5jD_mIixvIx72yu_yg6kgRV4dk7gvl0WZ40&cs=540x0",
  },
  {
    id: 4,
    title: "Костюм relaxed fit",
    brand: "Off-White",
    category: "Мужчины",
    price: 38990,
    imageUrl:
      "https://sun9-35.userapi.com/s/v1/ig2/79hcFNb44SQdgUrTWcAn78i5le7Cr28P5jcTeL1W6oKtIsFobBYGGFRObExsXa_oiKIfEIaIUObynmINyKgMGFLP.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,900x1200&from=bu&u=VClFAJoQV26Nl7Dfno8Nf7ue0wmlJe6Peh3HOT9GdmQ&cs=540x0",
  },
  {
    id: 5,
    title: "Кроссовки Runner",
    brand: "Balenciaga",
    category: "Мужчины",
    price: 29990,
    imageUrl:
      "https://sun9-2.userapi.com/s/v1/ig2/p6QZshRf126pA8oSZjrHN49Cb11dJHlo4W6azk_EgJxhb3SDd01tl4EZJ0ZBSxoGQq8KOzVM2xUwMZCBwn1azhsH.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,900x1200&from=bu&u=0pPkuRGVeywkzggcaAbma9QZkQ3V38id_C_brPTYc44&cs=540x0",
  },
  {
    id: 6,
    title: "Сумка на плечо Kate",
    brand: "Saint Laurent",
    category: "Женщины",
    price: 64990,
    imageUrl:
      "https://sun9-37.userapi.com/s/v1/ig2/myZFubArjSjnwUMxMzHy7eRyi0UL1I5WQMP3aqGqgB6r1UeVwmYSwjCweepH501RhkOMKtjM_zlhXcm2jdXmprA_.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=LFKkNw95ulc6izLfdl8_Yyg2LF8fj4566J9qRPKnc7U&cs=540x0",
  },
  {
    id: 7,
    title: "Пиджак в мужском стиле",
    brand: "Jacquemus",
    category: "Женщины",
    price: 31990,
    imageUrl:
      "https://sun9-32.userapi.com/s/v1/ig2/s5IdU6fC7rQMNlndBIhoVKtu54u2wf_0ZO1eDx5A-5kRG202BHevCgxu9aAWkQmmpAwsDtFihqsyXs2T1zof-nuE.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1600x1600&from=bu&u=I2uD9WBDq_io77dqbRpjw_cL-PmubQAUyP74sJlPWYk&cs=540x0",
  },
  {
    id: 8,
    title: "Футболка с логотипом",
    brand: "Off-White",
    category: "Мужчины",
    price: 16990,
    imageUrl:
      "https://sun9-19.userapi.com/s/v1/ig2/lmkSQgMHegUaPRsCZ-xq8QeOzeJtevMMUfiLrgEkBtioNg35H0ok-X76lztgpwTvlGqMNqmA2tEmwWfwxPEh1g6k.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,2000x2000&from=bu&u=uJKw9dWV-WwdyuCkbFGyS88AQ-1yWhJrkCVUdDYTYdk&cs=540x0",
  },
  {
    id: 9,
    title: "Платье-комбинация с разрезом",
    brand: "Saint Laurent",
    category: "Женщины",
    price: 47990,
    imageUrl:
      "https://sun9-35.userapi.com/s/v1/ig2/JPuZ0yA2750qH04jSWwI7enuWJ0beKAkbdEyEd8hNL9ztr5-tJNRkZBS1tcTOCMpIp6gxF1ALZ5xQsdYV1RcUJMn.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1500x1500&from=bu&u=popIjDbWGkVeqPtbhJPw2N6oq2k_qX6Dl_ze5aqMUQI&cs=540x0",
  },
  {
    id: 10,
    title: "Джинсы straight blue",
    brand: "Acne Studios",
    category: "Мужчины",
    price: 22990,
    imageUrl:
      "https://sun9-78.userapi.com/s/v1/ig2/xNhoOmdExChYFbtx12IcVIKg7RvdBLMeZNBXHt1XqIVJ3lTbjM6xeIr6c6IAC92XoKQK4v-CnNJ5_Cw0ve8y9GZi.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,2400x2400&from=bu&u=50rLlx79iYZaduhdGlIzhnhIoBxyKaT9c94bDY2JGwI&cs=540x0",
  },
  {
    id: 11,
    title: "Кеды Paris low",
    brand: "Saint Laurent",
    category: "Мужчины",
    price: 27990,
    imageUrl:
      "https://sun9-73.userapi.com/s/v1/ig2/I-6kq1WslSJ0iAgtUpXS4wDde8Z1LIcFhwNOIeQ8oCvD5IqkwghiMVCPjt1JTqeQiDyXbfJopL8lc-zSvEy7L8_p.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1600x1600&from=bu&u=RpP3G1TBKa0zAiqC8x5rwFwxgHiaYn93mt98H7XIaLA&cs=540x0",
  },
  {
    id: 12,
    title: "Рубашка oversize из хлопка",
    brand: "The Row",
    category: "Женщины",
    price: 24990,
    imageUrl:
      "https://sun9-6.userapi.com/s/v1/ig2/a_tcInTrh4eoByfX6lLfO7FEGoCkAJb_AAjqRniIM4TVOOOax9KLJYBO9y8GWAIrRVs0zwU4e6s4GTzfRha-EE7_.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1280x1280,1440x1440,1600x1600&from=bu&u=6Bpn18kbULhveqZiugKQHGCmaaO1x3Vm6vRGBWvd03I&cs=540x0",
  },
];

export default products;
