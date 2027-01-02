/* Curio: Amrit's mascot agent, on every page of the site.
   It floats in the empty margin beside the section being read, answers from the page's own words when asked,
   and shows where each answer came from. Its discipline: it may cross the text while flying, but once it stops
   it rests on nothing. No AI and no network: every answer below is written out here. */
(function(){
'use strict';
if (window.__curio) return; window.__curio = true;
var d = document, w = window;
/* The home page has its own script of questions below. Every other page is read as it is: its headings become the places, and Curio answers in Amrit's own sentences. */
var HOME = !!d.querySelector('main#work section.hv');
var reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
var coarse = !!(w.matchMedia && w.matchMedia('(pointer: coarse)').matches);
var IMG = 'data:image/webp;base64,UklGRvoeAABXRUJQVlA4WAoAAAAQAAAArwAArAAAQUxQSOMNAAABDAVt20gJf9j7eocgIiaAsKgXZTS1ZOtFQW/VY8qUjQkxSRsyY4iQv9CnOLDccC48tob/nyHZ1e///89BbNu5iO3k2vbJjW3btu3kxLZt28ZzYmunqv7Vvxc70zNdszmvI2ICJLltJEgS9v9fXvNSWZGRkdVzjogJwMSqCrDwJuOffHvCG7cf/OtJAcPErQG/uPwLdk3PbDM1REY20ZapWstUBsLwk2tIppjcU4qZfG1DQJuRwVJDXdPyFOM+ZYqeu6dIXjgNtBkZIBVgyhU2Pnr8BWcftv4iYwHVwgw7kiH3mAIfmRPaxACLAaue+mrFzkPPnLgsYFKSYVPGmHOuhlVVh5wDn5hedAQSYJmrKtJDx1iR8dIlIFKOYqWhGHOdquqQ27wCKn2QAVPY3t8xtaPnzp6C8+sdBFqK6FQvMOQatQPXgzVcrpjhenrw3GMkr5oG2g8R6c2wB9u5E2opvz8zPlYxwyMcSrl3b/PBGaE9qJkCMDOpJZjh/Zw6JTu5zd1GGJFJ7+KQ574O8d5JReqoYbhiuGkNw3qMue+xemaSW9RMRdRMpZbhNLY997nNi1S7qQKz/uvo6x549MFL9vjltIBqF9E7qgY8x1WvEBPUNe1m+Duj574HbgjrZMByZ7zP7m8etwxgHRRzf0HvX47c7QYFMO+/Drn4ltuvPn7TpUYBJh1Epni5Srn/Kb83gwgAESx8QSBjjDHF0E5kOH12qAAw/KzyXNdO4hUv/wApRAyj/nvT5+wan9pzDkCHGbZnzE1GHgQDFNj2a+aYcvcUnR9uAMiwdRlrJUHp8Ze5CvzqPpIhxI4V+dH+M8IAwRSvVqkRr96fASIYcw4ZPdf3QB43GgLDTgy9pOR8qZsUopjimMwQUn79nwL5xm9hMPyJKTcbuSFGyeRXM3juPQZe2FIx7NqHsvOFGiIlGOZ/lCl4ru9t+hYwwxkMDYXqehnVuobt3Fcf4skww2aMNWAj8ZE6KFCx8Jsc8tx7dO4KnewlxoYSP5gZh7Od+5wCt8Bo/ImpB0LlohooUDHrSxzKffXIbbDEUPaGPHGZXzN6vzylb5cAfvxd5Z08A6ls3a1E0SkeYDv32b1a9deMuelUnfZmFXP/Ax8Yg9FPM9VINpzfLVqS4li2c3+rnBOfPZSpseyJnpsM/A9wMGOnyCLFWN1rBRlWjdH7l3P1necCPDVU3TcKi3zvXiulxLUBiBQieg9DrqnU0XMJ2T036u4rAmcydNpPfHKslGP4PT03kv/5wMD9oXN/VqWeqmGeql/CUKzgKsZaHx15rxnGMXpfAg+EoljFgl9XPvKl6rM5MRp7MngPOWcPvMxMyjGsy5BHSs+mnLgqWoYjWYVu7u7Zg/PCSUVQruLkH4bAcTBRbPktY0zD3N1TjMz7KQTlCuRBxhElfVvDIIYl7yKrEGIMoR1J3rUqRFDUVG8zlYMzSU7sDANgkD9d/xW7fnHdHwATlDXbJyUl5/oDt+4ABbDwuAPOvvzq8fv9Yz4AhiJleKc5PqtheWimlsg1OwEmqCmGiWqG4WImglk+6qbETbtVh8SfdwPUTFXVTFGiKgBMOd3UkwLAKJn0ZcZOqehjhyHOb+aHditaFZhr3En3vfr26y/cuP8vJgf0tp5ee+jgVMfE5yaBDIIBK43/hDVf3nVmHMXQJSNS9j4gVmfCUL4IFr44kjHGlFKMMZETNh2XU7e8pV0ahyT+dxAU2OJLevRcMwXyrVDVSE41T0jVhBkgxQlGnc0q5l5ToudBmxh4EhSlCya/liHlxpRrW+Zz3VcVK0109NVs56Yhkc9NfGo0pDTDcRzKtXW4BMcir4CicMM4Bq/X+rL2LQ/BClOZ88OccvPIhRPc4+/RKgwns+2lsXJsZMofLo9WSYqlvkupKc+U374x8fM/o1WQ4TS2c9OPjMeUHBn/j1Yxgmnfq1JhjDElx+z/h5Vi+DNTLtfjgz26bw4r5jCGEizU+I6cY+I6aJWhuJyxAAuohA/JMX23BqwEgT7EVEASDR8bq0+XgBUx6fOl5HOgVg58eSbRIl4oKoPMy23eaCoFtB7rQZus+YzIrgcegVZjUFzDWKv/LcdYTdzLHvkvWGOG/RiK+OKGnPKHc0Ob+1XlP1CtgddLY4IpX6vSRIMHbgJrCIaDGUYoLoj5k3mhDSnm+dy9KAzR5Uj2wCulKSi2ZxhxSPImKk555B9gDYna9QwjzVJu9MDHx4g0A8F0zzAW1E3Dne6J28Ia0tFY8CXGQUAJX5Bzqt6aRqQBMQGA+Z6pUln2ksiSy3LgntD+GYAfb3jybY++X3lh8t0xfzaHaJ8UmHz9277h8NzZbSQk4Z4cuBusPwZd5xmyCiFEzzlXyyTOkJPfkKrXphLpRwsL3UGG6Hl4VeWckPOHilflwC1gfTD88UOGlLt2Osxn2XtstPRm2DSx7blmTVcmy82e/JewXgwb0WOuzbkfGngxtAfFyt97zAPpJ3j1+VzQWiqzvMGYJ2Ijt4fVEcUFDLlZNb/oqTEiNQyreswF+T62ck7LwWoIrmG7qZ8feUAtLB3de5HEXyLx6TEihYMZck8S/hA5hyWg3SZ5kmmiJ3BHWLclh6rcW/6akTdBuv2X3tvfM/HDmaFddmac+MmJv4N1OWqiKHCfGkf34IvwBddAu2zNVOujPyDxjakgnf5U+cAw5gO9CotAO833OX2wGEBwVU78K6yT3FmlQQkZSy6P3LsbtuYgGdNuTuD4GjN9VKVG0Be5zqDbIZ0MuzI0kqDthya+MBmkg8jkLzI0k08yzfn+zF2gWOmbHJu516d8NT+0Ewx/i1WY2Mm+TA0Y/vUtozfgADR5LNnAY82YnPgLWDcYln+MDKlvT05oQF+u+WMtKCbZ9UOyL+xR8H7kKyP/XQ8GzH3gs6k33orwlqyyVPDcYwxa1uoBMgrYInh5eWT/ujzYWacXhR2acyqAbEpLWWH8TuBaPQgmv5Ip5fqe2e5IBTXPPrM8cM16omNvYNtzH9LYoEXFNdmI/FstMZzDdh50eYfH7ZQSf1FLsS1Drs0VkvDiBMd4bDpXqaNYbCilepdilZAZVpzzamgRaJ0bGHN3XES2tWR7r9P5yRw1DKu55xLYUUETNOzbQUPim9NCuiiuYKwXQ6pIkqbM73p0VDfFAt9kr3MSXcW9bDGhN/IaKDq3sDFjLnSBHo9GuEnlKLS6KC6oQikX2stMOjaBdRKMfZ6xNCalbFy1WrmbYp6v6MVIwqRux7Ln/GBGaLflq1y25xnnLox8wCCdDD+n9wc9zrmBJpVTYOi2OnNfdZGcqrusGLlBDcUyuajloLE4VLUXgdZY6Ht6Pz6aPgpsJT49BtJFMP2EEcFdORV5MhQ17GHGwTPl6Ip0Jv4R1g2K8xh64pewWEKD851pIDVa2LYPF8rTFPqSlsCTYaipWNHz4AoSq8stOj2n1eoJJnuFqSgVPyHyuTGobziRsRfOWMjT6ymXHQKrp1jV82BPmEib5+9+Cq0nGPVUlfrlCMGHpIhK4NUQ9GjYkbEf5LDlXSplNU/Vr2C9iEz/Xk59GNyhhYbuB10i72kJejbsxNgENQ3Jg6+QpJL4N1hvItO8XqUGsqNjabmYSoEkCslL5EMtkd5g+BtjE0Pd1Z+qP8LQT8N4tuuRcJcNHSZE3qWKvopM/xxjD8N7oYdVElKlJJekuAqsP1D8eAJjnZyrqsplhIXsDpgYeTYU/TYs9zFDrdyHdiTRkPtT/mRu6R8My77J4HXKJV8duQ0UDRpmv54MXt55E/RE3t1SaQIG3e59MsXkOWdPMfWHhCTebLCDLmr2kn/zEyiaVWCOg98mySpnkvRGvCkoeb4owFsqaYncBoamxYDp1jz/2c8z+f07VzzK1AVvS8h7YXcFqdYOB14Nk8YANQBj51x6lZUWng6zTahSv0LeccJW8sAhz4lvzyaKIrVl6NzCn6vk9RTKfel6tlDKyb9ZCYZiRdVUBYbDGTrkKgcOPzJzI0WuixbKFxtzO0OHzjdc6oG7oYVBVMzxNmOdX+ltHgOTgYBi2S+r9EPjbZ4JFQxoC79rexokvGCIt3lBSwUDa1iLKY0YDPDA8aNFMcAtbMbkvRiUwlQPPMNEMdCGLeiph33PHhaMiYlHQgR9llJg2CBXsZkkh+ZGVttBBQNv+Nf3DE21y+jAL/8OEzQrUgJaWONdtn0gRqfEJ5dGC00XghbmvIWeBgFjAnniVDCMEDCMPrBiKM+cFPnZeoBixIAC//iAKU1h9TTBA3n1AjBBESJSBMQw+wVk8DKGeyTfXhswlFkOYMDa7zHHESdmfnX49BBFqQVBFTMeP8QU+1D1xhSPmWH8TwDDAIpIU4ABy99EptDTwKaQGa9YHjDBCAUx4K/3kB598FII5LfjlwNUMZhlACqQP95BMqbBStHJtw/4CaCKkd4ArHbOF6SHNCAeg5N+1ybTA6ooXAYBYgDm3fEJkjlGLy3FkEk+fejyAEzxAymqwJjVj342k/QYk5fg7inGTHLooaPWGAtISzASShkAtAVg7PK73vA+h6cYUnLvl3uK7ZAqknzr0q0XMQCmgpFRpBRAzABgpj8fdMPr37Nz9hRjjKlmTMkrdv7m2Ut3Xn0aADAT/DCLthQAJl/4T7ucd98bnwX2txp6/7lbT9rm9/OPAQBrqWCElYIAiLZaiuEy1Xwr/Hn9XY47++o777v/oScevv++O2668IQDthr3m6VmmQQdtWUqGGwAVlA4IPAQAACQWACdASqwAK0APikSh0KhoQo02pwMAUJY21fwKxhXP2oE+g872zf4zGH+nD+X/WPx3+AHq9/T3o19NTzP/rx+vXuif6r1i+gB/M/8B6wHqbegp+wvpnft18D/9a/4v7P/AN/M/73/8fYA9ADgafwA/U35Y/D/s3+SP7D+ZT24vcfputH/2Gc91zPe7/1PhI/3HIn/mf+j9Uv8l4rv0//RewL/Kf59/rP77+4H+5+lT+l/4/+R/Lf2xflf+K/4v93+AX+Qfy3/Kf1798v878znr9/cP2K/0+M6wqJgVTsqNxjGXvK+wpt4FB0sVn+3mGwDcKBhAB/hwrIxPFZ47pdV037PySI7p9KyXySWV97AO5Y8ub5UxYUW85H4RocNc/cI7P7d4nb68VTpljF3TCrHCNhFb3WSjstw3G1+99Hu+4lJpzk+cE1G5aUqt+C4sLZlkZy89sz8itTMdEbwr0rVZUKEOFab19oQ1nGJSXCL0HMFsttjiHxYRvxSbQqD5g7WMhxuBsZ63ZCXw8HIhCcIB787Z7k7uw35ZOocofCtye8SetGBLW412yzuiaa/L95/6osLXXkHX74e8c2CviNkHoP5vs4tkIlcDgee81zUThwQ72pLLlwqm+BM3kAmM9VxK3mpEDzimCvRVD/1leVWElWVddTyq+W286nAVAALb86YHmvAlbYjVVBXqZ95FDqsaYGGYWsiSIoz9XlkzXgZ2dzu3rKD+DL8TaMTeoXXsLoi5ifzmM+8zoIv75DrdxJ47drkKBF/AgVrRElbLd26fE/tasobEzXzXZMQVT98er6NHbz9oo+X4w99wHakmEAdGr2pfJ3hhJ8Ip7t9chi71G7ESjZDxan+ltcYrILj2QM3+c5YDQMLBlHeZ2dmkdSO3iw1jRwc04AEUN/WhxWMhxtMusWpf7fmoRi5UpdKlNex6OmjkPngpfloWwAA/veQ4CR/qDETDrOSJhComR+UXH2dQuCTPbsGSHxYye3by/9EbRBQpTGZ6sm52S8q6lelqKXvgluawFheMIOw/5h6S0cfy63yoSVS1q5TGpg0k4sY+s3ooxnpc0sawy5CkxrlMuaDh++KEogKfXoiyupp8/AgK3+w0QzWKqkWZs32CJIeFYLEcE8xJuOI9ecVymq7r+j8OGNrYrgtbNZV6Z/HdYWzAsCtYpOH10H6Dr9MT3MkEKeajkPq9Pl3E/2O4/pq8Sdd5L+PqE1DdnikxaeGy1EgtIAeb0ZyGzudep8X5GBTCRAnulF0choAgaEtcWhqPANFL1mhaCUOiyMyWyXK1CMdSex3u3jSfeHsb4qvieeUWa/JO2FSYrSnAcbKx6vzKj5YIglefuRZaCKK5+RXkJ34xnwaGdmkGEGxHiUG2t4nQvdMtbThZw9Su6fMNJbWp3XnPncxSUGXYh9n+7OvvQxj1YhGlEIHxyl50IdBabxRz7mAS90bLTFALkuNflTTF4iepEMfW/cTg2w3+YdV/xKLppiUOB923BBrsgaJIC4d09C2CfNB6VhlqqqWQ5IFLIZ0vy/xuSZl3wUdy1M7eA9hHXNQiwUydJEy22JiIqJwCKYrxoRTXYlPd7p7rCZkLpu0bLWriQaW96sXvqIrLU7K3+lxZ1OAR0rbz5xS0eL0+Ltr0RltjeCQW4gR96+POOjPliB3o59DF0J933qTB7r20Cz/wxNLk6h8+Pfv2IiyE0mjcmdHsb3R4PQ3IUuE7vG9TVFgbZnya42KV7eB15blZN39u2uCDOgv+pqyRLwNuvQ/tS72jzHmkckjl+sR8iBqVyaz+WPT2gEMHYhf71jvaOVLN6tf9+XCQMiCrjESQGa+k6tlQ8DMZksBvV//iOuVgzcVJCv89XwBX/SiilGcYA87xNdNW6XoImxCQipsfGTywzTOSalvS6iU9vdZhec8tNWPnAEan0dzbkHL+MwmGDd7r0G3s1+IsI38kiN3Ps96XQserZ3MG6SP4DF/Q9rEA6pvD7DMEkTDenZPpWIwuPc4Qd0IbVn9jD+lrgXlLKoFkOKbL2yniGAniPthIPG35HDj/W+L/E/YZm2ofRm2ipKENORuz+MLgeG+Mmc1phj34GgD6/7mAXESeWjaUiaoBedoNe/W2tmKA+keV3+jTmubDoSe6CDHJW6faQLDyVYvcWRvMXhfZKPSl7qNLlz13BJ0rqAU/CbQAiVeaTiP0t6b3njaybXSLFsWo277S16DyQn3LzpvqGD1UsOAioqLWBWak3RQPXfea9/xBXkXy6HwTBvH5tP66z0efdg/e7lGeyIc4Xf/As3ZPx5W7z/2ZH5jFi3+0ZaJTotAlEUhX995bp4mZi5qHOs/uDRdt/LpAjpgjL57a3O4loHnKFStB/sbqHUYK/F/M7MMiVWpVtbDYRTEii7r7Wd9ze44/yPxp6nP3bcuUoGF5ZNNKSv6zH1d1tlclUjDj9xwGj4EAvl+ZJA4qc/1LVH9YJsKyAOf/1xwHt3Zcza40HTC5H+eJqyb/6J5cEg9oWancfvnK0ahDfwf2eN6HSaQ+jNQuqGDlYMKjxTWLNVZLNL7fWjy1kMi67QTAUmfrAUTXSGirPjkknWdYdaI9f+zOt3OL4FspN/cTLyVRCI7OVshq+rLn/JCPsK1+kppyjurkFw+HakDTm3GPApWpcK/a7+1NjxuTBj4NLeGBqDhEtov99GNgqmOxYF1Yb3xc0vgr2HgWX14SvoG9aWi6pluq2mkIA2nfLDrYrB9f8oIPhSw7YUtaMClUwZPakSGy/ccM6fhLCX3iQ09zhCi7+bmBzH8y0CbYo6LmDpnox81jizkpLxwJZhoebphAoBDbUuEWukr5sOf1Dxax9rySFnF/tOPLYTiXv46+MYPMTt6AyjVD8ztX7QbK0Sp44mRmUz/KDP8gPn/NFEdFdA7hIz93g6bKPId6RXjTiJftJIdi0DMYPLwb7uoCME79/Nudjo6/+Gv0xsaTex2SVqneI/hIxXy9VVQvlI8BK0R5irIlJJX7ZJ081zC+e97mLOE5+cqlJ9/7h8Vobmoqk4g6ZZkdej0m/at2DcSDys74KhxFWKcE+d7Rwg95RPC4mdiAWgKLIJ/0gD6PORK8I2rfQckUFm3v9l6WO35u+SfAGKPqxpjEZU6iHr8NLnZWLQF1cnTbtu8NnFIp3ZtT7/3Ac32Obx3YYqXmDohDkVX6plqaNosuXNNjwzHREJjajMYlLpzPShZKTgRW6J7z1XWccWxGz6Pnu2YhxR5yvy9k/ODax0HlUqOxG4jbTNQzsdPRP1ZBL+EZjgWW+/eamdOQeP1FPJw+8zWsK/GFA1DDjOBklYTzOK8wbcyKDkz39XqSKdrnvt1n+aACFFtLmiJ3J2of6kzdMsMZ5ZZupHXJXyuKshoahIjQf7FNIeS5mNsda7pWkkbM+Fwu9Or6PIypfdAyF+OLKpJVM0ZWvOtY78l3d73K/OWF1kpmV5N/OROLjvfXp23GVbH1KDPFXFqx+2/Bo7joxSaxnyW/EylsOMD4v0itC5qE1rvagWGq/Il9UOv+KnTNSLBZZhLZh31Eo35LYRPB6Q8RtrN7FuFogYwGvlMpAjWxxwRBLOHU89zMtFIuKMKegjLc947DSFXIAMFPymC44T+9a9xBI9iSSST1LOJEmHx1wBpaeOEW1MJ5jNkxgTE0ZeLrJz1bixnKKaeFx7/PZSe4f+aKrOQKHjf3+7HfwV1Ovr9/d00bzZpg6YD/2+qH6W3B+Tn1P1maehFcIH5gCWcfemsGd5in7enx2g2x93yLs8J4zYz+t3b8ZVWtyYJHfDB0Sbnzn8N8AnzWNNgNpwfA0B1fQgWEPVt1JeCYm1j1IQzaiSdRQzNGhIZq+2sebL95jiFR0GvgtG7KF43J+rvYqbo4y9jop6eNbdM81/9KrUvfRsnVdQNwEqn+TnqdnwDRWAhLLeXHIadUAN0ZS/oLVVztzLKPi44pWGPObTBd0mSAGp3On3Nk9HJQoPM+djhs3t9JKDPGCPTSZg38sZB+UltY328K5/4DTt7dVizBTx77Eh+xjM7nD1flUM0DiyDskQS73kuvUGp66hxohWj3/vw58HunIr6RGSv+RCCOPUbocpqjlzIfVkgL3hPzT7IoSpx78emKqPF/994qgUP+NQAxS/erWoZIIM6MYDyShrl7WimipkmNOudsVXPNJA9suv1Lk9FJJX5JDf12Qq0keE022zym7x00prOPLylSDTpee8Ag3PVch7r6Z9rEq8kLSkhgVRnqwGei3RBIqV/9RJ3E69NkHFrmQL3rhf3SEOSmrMR+bMBBwL35mjIQqSfv4y5LjDO+ugo9Y/VL6JI91a/z18xTNDv68ZsPI/zc1LfguM9aj4oJR8T5lJuNI57ooeDYKK6K0SppD5a7UodZQPQooRzcgEU8j1x7JKiNcoc6frnM+NS/lckA6LEgxprGnwzfmYVpnrsY3El/Fp0jjGu26PNsvtyszYaJbduisMfuNTtiLAZGPd+TMlXW6p3NAs3Q03jhUOpHp9bXexgLVUndckeK7/fovwR9RRTo7Y2S9VQZgW3cYLUNZ5fhV07O3kx6Dn0KWAC7OswWLbjSjLY02gxsGKVAIump5PIEEtKgSkuwddA+dfT3rkTPgc2zaQPKycnurK7VnScUOoQQzTYbeicSrbxMwKvgVudQPqontQd8LK9vuM+RM0L4GRT7+Nkukb0RAtYHqGPHNUYCXdtcFBWLja36p1pmnn2iBRf4JzTJ/i11Ymm7+KFDYevrprvNtoG+XJCK+kVpnqDWwVL7JJ0VQav2HQ3EJkn0VftDYWiBU2m1hWkjJ+SlIcSn6GNZa+v7U4kjTtm8xsrox9hpaazV52TeHt32vcovGvq11c30uT5kMu7yFCKMK8+NbfQjHrDLy8u1ZAGFxLLew/CY02pMzAp6ZgpP7JKOA472YcHK41IkQ+nEz+yYoLQI9IFNl/yglkMRbwQ/SWeqyz0wdrgeLPb9vv03KQfEKkCwJD4xg0EhBY3go50jOpcMgMBSwr4x28KEW0zS9YKMeg2bFarhzxI4wA8vFDMGntCdcX4aF+iWFPjqY8TfzR08DnsS2xIwXTo0JC1P+wz7sWrFcrJ8nyQidyT98meRpxDCZENyvnyLhaDHH6FnUYu7ZF6ivM2/VB7vSHAN3m/FZP7ZVvCKik7a4PtCywGA3e2xEG8YCOvyPR7FBhDZ+luWZGr4LbnZEaXfS0/v8WE/2dX2tfoL0mIJ3zjm5rFO6zZOsGxNcXujlBjC1oS4EXAZbB0FV9WeBQqhKfgutnC3dPd/wfz7B/wICkIvHN9DX21HEFGq3AmKsReefLhezX/2DcRFJy7QABmLbVS8anSEmvFrZk5fIIrSV1hl+0sCwV+wu7NFmo3WpczXsVeDED1wY5Dm88dBuYFXZ+l6BBOEjWVKXCJ4pNmZjxL8ea246df+2Z5mAfjjI8/ypCnTS3st6UdckhnLeTDebGks6taGrh9VtOVRpOb//90MTYCt/+nKOHOydfqDWQh88lWDYLX8D5Hlwl4Lx9u+x+cFmjVDiRBvzgFqxc6ZskTBaPhuqY+hQKyO4lWskZJM4OnZtyTe3LWB49ujvLBPuwUX0JmKQ62F1X9UlsTIkOmktwgdUFOyh3MNDJ7tYUkmS2cvpdAVH3J7CaO3MUwHRaAgdWlDA60AR5CEyE06Drn2RPozpaobbHPbwo7UyMKZsCuACLm8pwsEoCURQNI+7IL2OPKL841lWhrPofrnIR1bD8L2a5qnQqJJr5B00AA';
var FULL = 'Hi, I am Curio, Amrit\u2019s personal agent. I will help you walk through this portfolio.';
var SHORT = 'Hi, I\u2019m Curio. Ask me';
/* the tree is a small game: the visitor plays against Amrit's own best, which is read from the page. Once they have beaten it, against their own */
function treeTip() {
  var b = birdCount().best, o = d.querySelector('.hv-art .tree-ours'), his = o ? parseInt(o.textContent, 10) || 0 : 0, go = coarse ? 'Tap' : 'Click';
  if (his && b <= his) return 'This is a game. Amrit\u2019s best is ' + his + '. ' + go + ' the tree and see if you can beat it.';
  return 'This is a game' + (b ? ', and your highest is ' + b : '') + '. ' + go + ' the tree. Let\u2019s see how many birds you can set free' + (b ? ' this time.' : '.');
}

/* ---------- where things are on the page ---------- */
var SEC = {
  'top':           { box: '#lh',            head: '#lh .lh-h',          name: '' },
  'tree':          { box: '.hv-art',        head: '.hv-art img',        name: 'tree' },
  'work':          { box: '.hv-work',       head: '.hv-work h3',        name: 'work' },
  'writing':       { box: '.hv-writing',    head: '.hv-writing h3',     name: 'writing' },
  'talks':         { box: '.hv-talks',      head: '.hv-talks h3',       name: 'talks' },
  'side projects': { box: '.hv-side',       head: '.hv-side h3',        name: 'side projects' },
  'film':          { box: '.lh-band',       head: '.lh-band .lh-vw',    name: 'the film' },
  'essays':        { box: '#writing',       head: '#writing .blog-head', name: 'writing' },
  'curiocast':     { box: '#curiocast',     head: '#curiocast .cc-head', name: 'curiocast' },
  'contact':       { box: '#rf2',           head: '#rf2 .rf2-t',        name: 'contact' }
};
var ORDER = ['top', 'tree', 'work', 'writing', 'talks', 'side projects', 'film', 'essays', 'curiocast', 'contact'];

/* ---------- what Curio can say. Facts are the pages' own; the third-person wording is Curio's ---------- */
var STEPS = {
  'top': [
    { row: "Who is Amrit?", ask: 'Should I introduce Amrit?', say: 'Amrit Kumar is a Senior UX Designer at Sirion, and was at Airtel before. He has 13 years in design, the last 3 on AI. Earlier he co-founded a denim bag brand.', mark: 'a Senior UX Designer at Sirion. Ex Airtel. 13 years in design, the last 3 on AI.' },
    { row: "What job is he looking for?", ask: 'Should I tell you what he is looking for?', say: 'Amrit is available for Lead and Staff roles. At Sirion he already reviews other designers\u2019 work.', mark: 'Available for Lead and Staff roles' },
    { row: "Where has he worked?", ask: 'Should I list where he has worked?', say: 'Here is where Amrit has worked:', exp: true, from: 'Work page' },
    { row: "Show me his work", ask: 'Should I show you the work?', say: 'Here is the work.', scrollTo: 'work' }
  ],
  'tree': [
    { row: "Who drew the tree?", ask: 'Should I tell you about this tree?', dyn: 'tree' }
  ],
  'work': [
    { row: "What does he do at Sirion?", ask: 'Should I explain the work?', say: 'Amrit designs how legal teams check AI answers before they act on them. One click opens the exact sentence an answer came from.', mark: 'I design how they check AI answers before they act on them.' },
    { row: "Did people keep using his design?", ask: 'Should I show if people kept using his design?', say: 'The AI contract review Amrit designed took month-four retention from 5% to 23%. That means more people kept using it.', mark: 'The AI contract review I designed took month-four retention from 5% to 23%.' },
    { row: "What did he do at Airtel?", ask: 'Should I tell you what he did before Sirion?', say: 'At Airtel Thanks, Amrit redesigned help and support, used by 3M+ people a day. Calls dropped 9%, and people used the app more.', mark: 'Before that, at Airtel Thanks, I redesigned help and support, used by 3M+ people a day. Calls dropped 9%.' },
    { row: "Open the Work page", ask: 'Should I take you to the projects?', say: 'Opening the Work page.', link: 'See the projects', go: 'work.html' }
  ],
  'writing': [
    { row: "What does he write about?", ask: 'Should I explain what Amrit writes about?', say: 'Designing for AI: when an AI should speak, and what the screen should show when AI does the work. He also has a project on this, called Sensitivity.', mark: 'when an AI should speak, and what the screen should show when AI does the work' },
    { row: "Show me his latest essays", ask: 'Should I take you to the latest essays?', say: 'Here are the latest three.', scrollTo: 'essays' }
  ],
  'talks': [
    { spot: '#talk', row: "What was his talk?", ask: 'Should I tell you about Amrit\u2019s talk?', say: 'Amrit\u2019s concept for AI-assisted contract redlining was picked for a Lightning Talk at UX India 2023 in Bengaluru. The concept video is on the About page.', mark: 'My concept for AI-assisted contract redlining was picked for a Lightning Talk at UX India 2023 in Bengaluru.' },
    { row: "What did the talk idea do?", ask: 'Should I tell you what the talk idea did?', say: 'It pointed reviewers to the risky parts of a contract, suggested fixes, and drafted replacement clauses. The initial concept and the talk were Amrit\u2019s; he did not work on the version that later shipped.', from: 'About page' },
    { row: "Show me the concept video", ask: 'Should I take you to the concept video?', say: 'Opening the About page at the video.', link: 'Watch the concept video', go: 'about.html#talk' },
    { row: "What is Curiocast?", ask: 'Should I tell you about Curiocast?', say: 'Curiocast is a short podcast on design and AI that Amrit makes, in English and Hinglish. Each episode is one idea, 4 to 10 minutes.', mark: 'I also make Curiocast, a short podcast on design and AI, in English and Hinglish.' },
    { row: "Take me to Curiocast", ask: 'Should I take you to the episodes?', say: 'Here are the episodes.', scrollTo: 'curiocast' }
  ],
  'side projects': [
    { row: "What is Curiofinds?", ask: 'Should I explain Curiofinds?', say: 'Curiofinds puts good ideas about design, product and AI on one wall, each linked to its source. Amrit designed it and built it with Claude and ChatGPT.', mark: 'Curiofinds puts good ideas about design, product and AI on one wall, each linked to its source' },
    { row: "How does Curiofinds work?", ask: 'Should I tell you how Curiofinds works?', say: 'It is a discovery feed for designers and product people. AI turns good articles into short idea cards, and code checks each card against its article before it goes live.', from: 'Curiofinds page' },
    { row: "What was Zhero Denim?", ask: 'Should I tell you about Zhero Denim?', say: 'Zhero Denim was a bag brand Amrit started with his co-founders from NIFT: unisex bags in denim and leather, handcrafted in India.', mark: 'I co-founded Zhero Denim, a bag brand.', from: 'Zhero page' },
    { row: "Open the Curiofinds story", ask: 'Should I take you to the Curiofinds story?', say: 'Opening the Curiofinds story.', link: 'Curiofinds story', go: 'curiofinds-story.html' }
  ],
  'film': [
    { row: "What does this picture show?", ask: 'Should I explain this picture?', say: 'It shows one company, 40,000 contracts, and the layers of data inside them. AI can now connect meaning within the scattered pieces.', mark: 'One company, 40,000 contracts, and the layers of data inside them.' },
    { row: "Play the short film", ask: 'Should I play the short film about it?', say: 'Playing the film.', act: 'film' }
  ],
  'essays': [
    { row: "What are these essays about?", ask: 'Should I tell you what these essays are about?', say: 'Amrit writes about designing for AI: when an AI should speak, and what the screen should show when AI does the work.' },
    { row: "Open the newest essay", ask: 'Should I open the newest essay?', say: 'Opening it in a new tab.', act: 'essay' }
  ],
  'curiocast': [
    { row: "What is Curiocast?", ask: 'Should I tell you about Curiocast?', say: 'A short podcast on Curiofinds, Amrit\u2019s side project. The same kind of ideas, but to listen to instead of read.', mark: 'one idea about design, product or AI per episode, in English and Hinglish, 4 to 10 minutes each' },
    { row: "Play the first episode", ask: 'Should I play the first episode?', say: 'Playing the first episode.', act: 'episode' }
  ],
  'contact': [
    { row: "How do I reach Amrit?", ask: 'Should I show you how to reach Amrit?', say: 'His email and phone number are right here.', contact: true },
    { row: "Open his r\u00e9sum\u00e9", ask: 'Should I open his r\u00e9sum\u00e9?', say: 'Opening the r\u00e9sum\u00e9 in a new tab.', link: 'R\u00e9sum\u00e9', act: 'resume' }
  ]
};
/* More to ask at each place. Under "Something else" the first option changes with where Curio is, and moves on once it has been asked. */
var MORE = {
  'top': [
    { q: 'How did Amrit get into product design?', say: 'Amrit came to product through graphic design, fashion, and a denim label he co-founded.', from: 'About page' },
    { q: 'How does Amrit work?', proof: true, spot: '#process', say: 'He sits with the people doing the work and writes down what he thinks is true before he draws anything. Then he builds a working prototype in HTML, so people react to the real thing instead of a picture of it.', from: 'About page' },
    { q: 'Where is Amrit based?', say: 'Noida, India.', from: 'About page' }
  ],
  'work': [
    { q: 'What is Sirion?', say: 'Sirion is a contract platform that manages 7M+ contracts worth nearly $800B for companies like IBM and Vodafone, in 70+ countries.', from: 'Work page' },
    { q: 'Which projects can I read about?', list: true, say: 'Search, Auto Extraction and Reach from Sirion, then Sensitivity, Lineage and Curiofinds.', from: 'Work page' },
    { q: 'Has his work won anything?', say: 'Yes. Best AI-Driven Design Concept, at Sirion, 2024.', from: 'Work page' }
  ],
  'writing': [
    { q: 'What is the newest essay?', dyn: 'essay' },
    { q: 'Where does he publish?', say: 'The essays are on Medium and Curiofinds.', mark: 'The essays are on Medium and Curiofinds.' },
    { q: 'What is Sensitivity?', say: 'It looks at how an AI agent could decide when a finding deserves a person\u2019s attention, and when it should stay quiet.', from: 'Sensitivity page' }
  ],
  'talks': [
    { q: 'Where did he give the talk?', say: 'At UX India 2023, in Bengaluru. It was a Lightning Talk.', mark: 'Lightning Talk at UX India 2023' },
    { q: 'Did his talk idea ship?', say: 'A version later shipped in Sirion as Auto Redline. The initial concept and the talk were Amrit\u2019s; he did not work on the version that shipped.', from: 'About page' }
  ],
  'side projects': [
    { q: 'Who is Curiofinds for?', say: 'Designers and product people. It is a discovery feed.', from: 'Curiofinds page' },
    { q: 'How does Curiofinds keep its cards true?', say: 'No exact quote from the source, no card. And every number in a card must appear in that quote.', from: 'Curiofinds page' },
    { q: 'What does the name Zhero mean?', say: 'Zhero = Zhe + Hero. Zhe is neither he nor she.', from: 'Zhero page' },
    { q: 'What happened to Zhero Denim?', say: 'It didn\u2019t survive. Amrit says it taught him how to manage people, run a production pipeline and work across very different teams.', from: 'Zhero page' }
  ],
  'film': [
    { q: 'What questions does the film ask?', say: 'Did it find every piece of data that matters? Can I see the exact words a person wrote? Is this information still true today? If I accept it, what else changes? Does it need me now, or can it wait?', from: 'film' },
    { q: 'Where do the film’s questions lead?', say: 'The film names them Search, Proof, Lineage, Reach and Sensitivity. The Work page has the projects behind them.' }
  ],
  'curiocast': [
    { q: 'Open all the Curiocast episodes', say: 'On Curiofinds. Opening it in a new tab.', open: '#curiocast a.cc-all' }
  ],
  'contact': [
    { q: 'Where is Amrit based?', say: 'Noida, India.', from: 'About page' },
    { q: 'Where else is Amrit online?', dyn: 'elsewhere' },
    { q: 'What job is he looking for?', say: 'Lead and Staff roles.', from: 'top of this page' }
  ],
  'tree': [
    { q: 'How many birds have I set free?', dyn: 'birds', when: 'flown' },
    { q: 'What happens if I click the tree?', say: 'Birds fly out. The line under the tree counts how many you have set free.', when: 'unflown' }
  ]
};
var EXP = [
  ['Sirion.ai', 'Senior UX Designer', '2021\u2013now'],
  ['Bharti Airtel', 'UX Designer', '2019\u20132021'],
  ['Think Matra', 'UI/UX Designer', '2019'],
  ['Great Place to Study', 'Senior Creative UI Designer', '2018\u20132019'],
  ['Zhero Denim', 'Co-founder and Creative Director', '2017\u20132018'],
  ['Lee Cooper', 'Graphic and Product Designer', '2013\u20132017']
];

if (!HOME) { SEC = {}; ORDER = []; STEPS = {}; MORE = {}; }

/* ---------- state ---------- */
var vw0 = w.innerWidth || 1440, vh0 = w.innerHeight || 900;
var S = { x: Math.max(16, vw0 - 470), y: Math.max(84, vh0 - 230), layout: 'side', side: 'right', home: 'right', crossing: false, homeY: vh0 - 230,
  open: false, typed: '', full: '', ask: null, phase: 'idle', topic: 'intro', dragging: false, flying: false, small: false,
  ctx: null, pinned: false, auto: false, cw: 300, away: false, nudge: false, think: false, lift: 0, fly: 1400, hint: false, hintText: 'Ask me', beside: false, edge: false, cover: 0, keepCtx: null, prog: {}, declined: {}, note: '', near: null, hintPos: null };
var T = {}, hov = { k: false, c: false }, drag = null, jumping = false, idleFrom = Date.now(), treeSaid = false, introSaid = false;
var hlRange = null, hlMore = [], boxesCache = null, mounted = false, retried = false;
/* Curio's manners. It waits until the visitor has settled, drifts over, thinks for a moment, then offers one thing for the place they are at.
   An offer nobody takes dissolves by itself, and Curio stays quiet until the visitor scrolls to a place it has not spoken at yet.
   offered: places it has spoken at. nudged: places where the visitor closed it. ignored: offers closed with the x, in a row */
var hold = false, openY = 0, glare = null;
var offered = {}, nudged = {}, ignored = 0, introAt = 0, lastCov = false, ledUntil = 0, hurry = false, thinkFrom = 0, lastLook = 0;
/* timing. Curio behaves like a person walking beside the visitor: while they scroll it stays with what it was saying. When they stop, it finishes,
   waits a beat (SETTLE), walks over (a longer way takes longer), looks at the place (THINK), and only then speaks. No two waits are exactly the same */
var SETTLE = 900, THINK_AT = 700, TREE_AT = 700, READ_HELLO = 5500, THINK = 1700, LOOK_AT = 260, OVER = 1400, STAY_ASK = 20000, STAY_HELLO = 20000, STAY_TIP = 14000, STAY_ANSWER = 40000;
var lastEnd = 0, lastSlow = false, lastScroll = 0, landAt = 0, readUntil = 0, overFor = 0, overAt = 0, goBack = null, hovAt = 0;
/* ---------- walking along ----------
   Curio keeps to its own column. Up and down it goes with the visitor's mouse, a little late and never in a hurry; small moves it ignores.
   When the mouse comes over to Curio it stands still, so it is easy to press. Its eyes are on the mouse all the time. */
var FOLLOW = !reduce && !coarse && !!(w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches);
var ptr = { roll: false, rx: 0, ry: 0, dc: 1e9, px: 0, py: 0, come: 0, out: false, pull: null, x: 0, y: null, fy: 0, el: null, at: 0, still: 0, sx: 0, sy: 0 }, fol = { tx: null, ty: null, vx: 0, vy: 0, go: false, far: 0, aimY: -1e9, aimS: -1, ex: 0, ey: 0, lean: 0, last: 0 };
var DEAD = 78, LAG = 0.5, TOP_SPEED = 950, REST = 520;
function walking() { return FOLLOW && mounted && !compact() && !off() && !S.open && !drag && !S.small && !S.away && !jumping && S.phase !== 'typing'; }
function nearCurio() { if (ptr.y === null || ptr.out || (ptr.roll && !onLabel()) || lastScroll > ptr.at || (fol.tx !== null && Math.abs(fol.tx - S.x) > 14)) return false; var l = S.x - 44, r = S.x + 132; if (S.side === 'right') r = 1e9; else l = -1e9; return ptr.x > l && ptr.x < r && Math.abs(ptr.y - (S.y + 44)) < 150; }
function damp(cur, to, vel, dt) { var om = 2 / LAG, x = om * dt, ex = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x), ch = Math.max(-TOP_SPEED * LAG, Math.min(TOP_SPEED * LAG, cur - to)), t0 = cur - ch, tmp = (vel + om * ch) * dt; return [t0 + (ch + tmp) * ex, (vel - om * tmp) * ex]; }
var placed = false;
function putDown() { placed = true; S.x = fol.tx; S.y = fol.ty; fol.vx = fol.vy = 0; fol.go = false; btn.style.left = px(S.x, 'x'); btn.style.top = px(S.y, 'y'); btn.style.transition = 'opacity .5s ease'; btn.style.opacity = '1'; }
function besideTitle(b) {
  var k = null, h, r = b.getBoundingClientRect(), y0 = eye().y; if (HOME) ORDER.forEach(function (o) { if (boxEl(o) === b) k = o; }); else k = ptFind(b, y0, false).sec;
  h = k ? headRect(k) : null; if (k === 'tree' || k === 'top') h = null;
  if (h && h.height && h.top > 84 && h.bottom < VH() * 0.7 && (HOME || Math.abs(r.top - h.bottom) < 420 || r.top <= h.top)) return h.top + Math.min(h.height, 60) / 2;
  return Math.max(110, Math.min(VH() - 130, Math.max(r.top + 34, Math.min(r.bottom - 20, y0))));
}
function coming() { return onLabel() && Date.now() - ptr.come < 420; }
function walkFrame(ts) {
  w.requestAnimationFrame(walkFrame);
  var dt = Math.min(0.05, (ts - (fol.last || ts)) / 1000); fol.last = ts; if (!dt || !mounted || compact()) return;
  var now = Date.now();
  if (ptr.y !== null) {
    /* the eyes: on the mouse. While birds are flying, on the birds */
    var br = playing() && now - treeClick < 2600 ? treeRect() : null, lx = br ? br.left + br.width * 0.5 : ptr.x, ly = br ? br.top - 60 : ptr.y;
    var dx = lx - (S.x + 48), dy = ly - (S.y + 42), far = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, far / 170), e = 1 - Math.exp(-dt / 0.09);
    fol.ex += (dx / far * k * 5.8 - fol.ex) * e; fol.ey += (dy / far * k * 4.8 - fol.ey) * e;
    face.style.setProperty('--ex', fol.ex.toFixed(2) + 'px'); face.style.setProperty('--ey', fol.ey.toFixed(2) + 'px');
  }
  if (!walking()) { fol.vx = fol.vy = 0; fol.go = false; fol.aimS = -1; if (fol.lean) { fol.lean = 0; face.style.setProperty('--lean', '0deg'); } return; }
  if (ptr.y === null) ptr.fy = VH() * 0.42; else ptr.fy += ((ptr.pull !== null ? ptr.pull : ptr.out || ptr.roll ? VH() * readLine : ptr.y) - ptr.fy) * (1 - Math.exp(-dt / 0.15));
  if (now - lastScroll > 260 && !nearCurio() && (Math.abs(ptr.fy - fol.aimY) > 18 || fol.aimS !== w.scrollY)) { fol.aimY = ptr.fy; fol.aimS = w.scrollY; aiming = true; sync(); aiming = false; }
  else if (now - lastScroll > 1000 && fol.again !== w.scrollY && !nearCurio()) { fol.again = w.scrollY; onNow.at = ''; boxesCache = null; aiming = true; sync(); aiming = false; }
  if (fol.tx === null) return;
  if (!placed) { putDown(); return; }
  var stay = nearCurio() || coming(), ty = stay ? S.y : fol.ty, gap = Math.abs(ty - S.y), gx = Math.abs(fol.tx - S.x);
  if (!fol.go) { if (gap > DEAD || gx > 8 || (gap > 3 && fol.must)) { if (!fol.far) fol.far = now; if (now - fol.far > 130) fol.go = true; } else fol.far = 0; }
  if (!fol.go) return;
  var a = damp(S.y, ty, fol.vy, dt), b = damp(S.x, stay ? S.x : fol.tx, fol.vx, dt); S.y = a[0]; fol.vy = a[1]; S.x = b[0]; fol.vx = b[1];
  if (gap < 1.2 && gx < 1.2 && Math.abs(fol.vy) < 5 && Math.abs(fol.vx) < 5) { S.y = ty; fol.vy = fol.vx = 0; fol.go = false; fol.far = 0; fol.must = false; S.homeY = S.y; }
  fol.lean += (Math.max(-7, Math.min(7, fol.vy * 0.012 * (S.side === 'left' ? -1 : 1))) - fol.lean) * (1 - Math.exp(-dt / 0.12)); if (!fol.go) fol.lean = 0;
  face.style.setProperty('--lean', fol.lean.toFixed(2) + 'deg');
  btn.style.transition = 'opacity .3s ease'; btn.style.left = px(S.x, 'x'); btn.style.top = px(S.y, 'y');
}
var aiming = false, bornAt = 0;
/* how tall the card will be with the answer about to be given: laid out once, out of sight, and measured */
var planText = '', tallAt = {};
var NAMES = [['working prototype', 'auto-extraction.html#review-loop'], ['review loop', 'auto-extraction.html#review-loop'], ['About page', 'about.html'], ['Work page', 'work.html'], ['Auto Extraction page', 'auto-extraction.html'], ['Auto Extraction', 'auto-extraction.html'], ['AI contract review', 'auto-extraction.html'],
  ['full paper', 'sensitivity-paper.html'], ['story', 'sensitivity-scroll.html'], ['Sensitivity', 'sensitivity-scroll.html'], ['Zhero Denim', 'zhero.html'], ['Curiofinds', 'curiofinds-story.html'], ['Search', 'search.html'], ['Reach', 'work.html#wl-3']];
/* the links in an answer: [from, to, page]. Each page once, never the page the visitor is on, never one the line under the answer already links */
function namesIn(t, it) {
  var out = [], here = pageName(), skip = HOME && it && it.from && SRC_PAGE[it.from];
  if (/^(Opening|Playing)\b/.test(t)) return out;
  NAMES.forEach(function (n) {
    var i = t.indexOf(n[0]), e = i + n[0].length, before = t.slice(Math.max(0, i - 12), i); if (i < 0) return;
    /* "builds a working prototype": the proof is the running one on the Auto Extraction page */
    if (/#review-loop$/.test(n[1]) && (!(it && it.proof) || t.charAt(e) === 's')) return;
    if (n[1] === here || (n[1] === skip && !(it && it.list)) || (/^sensitivity/.test(here) && n[0] === 'Sensitivity')) return;
    if (n[0] === 'story' && !/\bwith a $/.test(before)) return;
    /* "on Curiofinds" is the product, and Search and Reach are also everyday words */
    if (n[0] === 'Curiofinds' && /\b(on|Medium and) $/i.test(before)) return; if ((n[0] === 'Search' || n[0] === 'Reach') && !(it && it.list) && !(n[0] === 'Search' && /\bIn $/.test(before))) return;
    if (out.some(function (o) { return o[2] === n[1] || (i < o[1] && e > o[0]); })) return;
    out.push([i, e, n[1]]);
  });
  return out.sort(function (x, y) { return x[0] - y[0]; });
}
/* an answer on the card, with its links. Drawn again only when the words change, so a click is never lost */
function putAnswer(host, t, it) {
  var k = (it ? 1 : 0) + t; if (host.curioKey === k) return; putText(host, t); host.curioKey = k; if (!it) return;
  var ls = namesIn(t, it), at = 0;
  Array.prototype.slice.call(host.childNodes).forEach(function (n) {
    if (n.nodeType !== 3) { at += 2; return; }
    var v = n.nodeValue, s0 = at, pos = 0, f = null; at += v.length;
    ls.forEach(function (l) { if (l[0] < s0 || l[1] > s0 + v.length) return; f = f || d.createDocumentFragment(); f.appendChild(d.createTextNode(v.slice(pos, l[0] - s0))); var a = el('a', null, v.slice(l[0] - s0, l[1] - s0)); a.href = './' + l[2] + (l[2] === 'about.html' && it.spot || l[2] === 'auto-extraction.html' && it.proof && '#review-loop' || ''); f.appendChild(a); pos = l[1] - s0; });
    if (f) { f.appendChild(d.createTextNode(v.slice(pos))); host.replaceChild(f, n); }
  });
}
function putText(host, t) { host.curioKey = null; var l = String(t || '').split('\n\n'); host.textContent = l[0]; for (var i = 1; i < l.length; i++) { if (!l[i]) continue; host.appendChild(el('i', 'curio-gap')); host.appendChild(d.createTextNode(l[i])); } }
function tallNow(cw) {
  var dq = ahead(S.ctx), key = cw + '|' + planText + '|' + (dq ? dq.q : ''); if (tallAt[key]) return tallAt[key];
  var m = card.cloneNode(true), q = function (c) { return m.querySelector(c); }, h; m.hidden = false; m.removeAttribute('id');
  m.style.cssText = 'left:0;top:0;visibility:hidden;pointer-events:none;animation:none;width:' + (cw / cal.k) + 'px'; m.classList.toggle('curio-narrow', cw < 290); m.classList.toggle('curio-tight', cw <= 256);
  q('.curio-text').style.display = ''; putAnswer(q('.curio-text>span'), planText, planIt); q('.curio-text').classList.remove('curio-going');
  ['.curio-caret', '.curio-sr', '.curio-note', '.curio-exp', '.curio-sum', '.curio-ask', '.curio-ok', '.curio-back', '.curio-rowswrap'].forEach(function (c) { if (q(c)) q(c).style.display = 'none'; });
  Array.prototype.forEach.call(m.querySelectorAll('.curio-no'), function (e) { e.style.display = e.classList.contains('curio-more') ? '' : 'none'; });
  q('.curio-offer').style.display = ''; q('.curio-offer').classList.add('curio-told'); q('.curio-more').textContent = 'Want to know more?';
  q('.curio-deep').style.display = dq ? '' : 'none'; if (dq) q('.curio-deep').firstChild.textContent = dq.q;
  root.appendChild(m); h = m.getBoundingClientRect().height; m.remove(); tallAt[key] = h; return h;
}
/* speaking: Curio stays in its own column and the card opens towards the words, where the room is. Null when no height has room for both */
function ownSpot(yT, loose) {
  var vw = VW(), vh = VH(), right = S.home === 'right', x = place(yT, S.home).x, best = null, c, cw, H, yy, k, xs, tp, cost, ball, cv, full;
  if (corner()) return null;
  var b = boxes().filter(function (r) { return r.right - r.left > 3 && r.bottom - r.top > 3; });
  /* how much of a place lies on pictures. 9: on words, or off the screen. Loose: when no height is quite clear, a picture may be covered a little, words never */
  function on(q) { var m = 0, i; if (q.left < 6 || q.right > vw - 6 || q.top < 8 || q.bottom > vh - 8) return 9; for (i = 0; i < b.length; i++) if (hit(q, b[i])) { if (!loose || b[i].tx || b[i].tap || b[i].fx) return 9; m = Math.max(m, over(q, b[i]) / ((q.right - q.left) * (q.bottom - q.top))); } return m; }
  for (c = 0; c < 5; c++) {
    cw = [300, 344, 264, 244, 226][c]; if (cw < 240 && !planText) continue; if (cw > 300 && !(planText && planText.length > 150)) continue; H = planText ? tallNow(cw) + 6 : planLen ? tallOf(cw) : S.open && !card.hidden ? Math.max(170, card.getBoundingClientRect().height + 6) : 170;
    for (yy = 84; yy <= vh - 108; yy += 12) {
      cost = Math.abs(yy - yT) + c * 24; if (best && cost >= best.cost) continue;
      ball = on(boxAt(x + 1, yy - 4, 87, 98)); if (ball > 0.5) continue;
      xs = [[right ? x + 96 : x - cw - 8, 'side', false], [right ? x - cw - 8 : x + 96, 'side', true], [right ? Math.min(x, vw - cw - 8) : Math.max(8, x + 88 - cw), 'stack', false]];
      for (k = 0; k < 3; k++) { tp = xs[k][1] === 'side' ? [yy - 6, yy + 94 - H] : [yy + 96, yy - 8 - H]; cv = Math.min(on(boxAt(xs[k][0] - 4, tp[0] - 2, cw + 8, H + 4)), on(boxAt(xs[k][0] - 4, tp[1] - 2, cw + 8, H + 4))); if (cv > 0.3) continue; full = cost + k + (cv + ball) * 700; if (best && full >= best.cost) continue; best = { cost: full, x: x, y: yy, layout: xs[k][1], inward: xs[k][2], cw: cw, cover: cv }; if (!cv) break; }
    }
  }
  return best;
}
/* nowhere quite clear: the height where Curio itself covers least. Words count twenty times as much as pictures */
function leastWalk(x, yT) {
  var b = boxes(), best = null, yy, i, c, r;
  for (yy = 84; yy <= VH() - 108; yy += 8) { r = boxAt(x + 2, yy, 84, 88); c = Math.abs(yy - yT) * 4; for (i = 0; i < b.length; i++) if (b[i].right - b[i].left < VW() * 0.92) c += over(r, b[i]) * (b[i].tx || b[i].tap || b[i].fx ? 20 : 1); if (!best || c < best[0]) best = [c, yy]; }
  return best ? best[1] : yT;
}
/* how much of a place is taken, 0 to 1. Hairlines and whole-page backgrounds do not count */
function coverOf(r) { var b = boxes(), sum = 0, i, wd, ht; for (i = 0; i < b.length; i++) { wd = b[i].right - b[i].left; ht = b[i].bottom - b[i].top; if (wd > 3 && ht > 3 && wd < VW() * 0.92) sum = Math.max(sum, over(r, b[i])); } return sum / ((r.right - r.left) * (r.bottom - r.top)); }
function blink() { if (!compact() && !d.hidden) { face.classList.add('curio-blink'); setTimeout(function () { face.classList.remove('curio-blink'); }, 130); } setTimeout(blink, 3200 + Math.random() * 4200); }
var readLine = 0.42;
function eye() {
  var o = ptr.out || ptr.roll, e; if (!o) { e = d.elementFromPoint(ptr.x, ptr.y); o = !!e && !root.contains(e) && inBar(e); }
  if (!o) return { x: ptr.x, y: ptr.y };
  var c = !HOME && AUTO.col ? AUTO.col : colRect(); return { x: c ? c.left + Math.min(200, (c.right - c.left) / 2) : VW() / 2, y: VH() * readLine };
}
function ptrOut(e) { if (e && e.relatedTarget) return; ptr.out = true; ptr.pull = null; ptr.still = Date.now(); }
function ptrMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return;
  var now = Date.now(); if (ptr.y === null) ptr.fy = e.clientY;
  if (ptr.roll && Math.abs(e.clientX - ptr.rx) + Math.abs(e.clientY - ptr.ry) < 8) return; ptr.roll = false;
  ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = now; ptr.el = e.target; if (ptr.out) { ptr.out = false; ptr.still = now; } var dc = Math.abs(S.x + 60 - ptr.x) + Math.abs(S.y + 44 - ptr.y); if (dc < ptr.dc - 3 && Math.abs(ptr.x - ptr.px) > Math.abs(ptr.y - ptr.py) * 0.6) ptr.come = now; ptr.dc = dc; ptr.px = ptr.x; ptr.py = ptr.y; if (!coming()) ptr.pull = null;
  if (Math.abs(ptr.x - ptr.sx) + Math.abs(ptr.y - ptr.sy) > 26) { ptr.sx = ptr.x; ptr.sy = ptr.y; ptr.still = now; }
}
/* what the mouse is resting on, and the first question about it the visitor has not had. A question they passed over twice is not shown again */
var onNow = { b: null, q: null, off: 0 }, passedBy = {};
/* ---------- the way on ----------
   After the last part of a page comes the next page. The visitor chooses which; a page they have been to is not offered again. */
var PAGES = {
  'auto-extraction.html': ['Auto Extraction', 'Auto Extraction: checking what the AI found', 1],
  'search.html': ['Search', 'Search: a deal, a document or a clause?', 1],
  'sensitivity-scroll.html': ['Sensitivity', 'Sensitivity: when should an AI speak up?', 1],
  'curiofinds-story.html': ['Curiofinds', 'Curiofinds: can AI write what people trust?', 1],
  'about.html': ['About', 'About Amrit: his route and how he works', 0],
  'work.html': ['Work', 'All his work on one page', 0],
  'sketchbook.html': ['the Sketchbook', 'Sketchbook: the small screens', 0],
  'zhero.html': ['Zhero', 'Zhero: the bag brand he co-founded', 0],
  'sensitivity-paper.html': ['the Sensitivity paper', 'Sensitivity: the full paper', 0],
  'index.html': ['the home page', '', 0]
};
var WAY = {
  'index.html': ['work.html', 'auto-extraction.html', 'about.html'],
  'sensitivity-scroll.html': ['auto-extraction.html', 'search.html', 'sensitivity-paper.html'],
  'curiofinds-story.html': ['auto-extraction.html', 'search.html', 'about.html'],
  'zhero.html': ['curiofinds-story.html', 'auto-extraction.html', 'about.html']
};
var WAY_ALL = ['auto-extraction.html', 'search.html', 'sensitivity-scroll.html', 'curiofinds-story.html', 'about.html', 'sketchbook.html', 'zhero.html'];
var been = [], wayShown = false, mountedAt = Date.now();
function goTo(p) { return function () { engaged(); try { w.sessionStorage.setItem('curioTour', p); } catch (e) {} go(p, PAGES[p][0] === 'About' || PAGES[p][0] === 'Work' ? 'the ' + PAGES[p][0] + ' page' : PAGES[p][0]); }; }
function way() {
  var here = pageName(), list = (WAY[here] || []).concat(WAY_ALL).filter(function (p, i, l) { return p !== here && been.indexOf(p) < 0 && l.indexOf(p) === i; }), studies = been.filter(function (p) { return PAGES[p] && PAGES[p][2]; }).length;
  var rows = list.slice(0, studies >= 2 ? 2 : 3).map(function (p) { return [PAGES[p][1], goTo(p)]; }), all = list.slice(0, rows.length).every(function (p) { return PAGES[p][2]; });
  if (studies >= 2 || !rows.length) general().forEach(function (x) { if (x.label === 'How do I reach Amrit?') rows.push([x.label, x.fn]); });
  if (!rows.length) return null;
  var first = !(PAGES[here] && PAGES[here][2]);
  return { say: all && first ? 'Let\u2019s see a case study' : all ? 'Let\u2019s see another case study' : 'Where to next?', head: (all && first ? 'Let\u2019s see a case study.' : all ? 'Let\u2019s see another case study.' : 'That was ' + ((PAGES[here] || ['this page'])[0]) + '. Where to next?') + (all ? ' Which one?' : ''), rows: rows };
}
/* the end of the page: less than most of a screen is left to scroll */
function atEnd() { var h = d.documentElement.scrollHeight, vh = w.innerHeight; return h > vh * 1.6 && w.scrollY + vh > h - vh * 0.55; }
function onward(self) {
  var t = way(); if (!t) return;
  if (!self) engaged(); wayShown = true; turned = 0; twoFrom = 1e9; twoTried = ''; clearTimeout(T.hint); clearTimeout(T.hintIn); clearTimeout(T.scroll); clearTimeout(T.fade); stopSmoke(); clearMark(); S.think = false; S.near = null;
  ptRows = { head: t.head, rows: t.rows, way: true }; freshRows(); planText = ''; planLen = 24; planMore = 40 + t.rows.length * 52; syncNow(); if (S.ctx) offered[S.ctx] = true;
  set({ open: true, small: false, hint: false, nudge: !!self, think: false, ask: null, typed: curHead, note: '', topic: 'prompt', phase: 'ready', pinned: !self, auto: false }, function () { syncNow(); planLen = 0; planMore = 0; }); fadeIn(self ? 26000 : STAY_ANSWER);
}
/* the one thing that comes next: further down this part, then the next part, then the next page. Never back up */
var lastAsked = { sec: null, i: -1, tab: null };
function tabOf(it) { var m = it && it.show ? /(\d+)$/.exec(it.show) : null; return m ? +m[1] : null; }
/* "Walk me through this page": part by part, down the page. One press for each; scrolling away or closing the card ends it */
var tour = false, SKIP = { 'tree': 1, 'film': 1, 'essays': 1 };
function walkNext(ctx) {
  var i = ORDER.indexOf(ctx), k, l; if (i < 0) return null;
  if (HOME) { for (i += 1; i < ORDER.length; i++) { k = ORDER[i]; if (!SKIP[k] && boxEl(k) && boxEl(k).offsetHeight) return { q: 'Next, ' + ABOUT[k], fn: stepTo(k, 'Next, ' + ABOUT[k]) }; } return null; }
  if (pageName() === 'work.html') { l = SUMS['work.html'].filter(function (x) { return x.at > i && x.name; })[0]; return l ? { q: 'Next, ' + l.name, fn: function () { engaged(); tour = true; hear('Next, ' + l.name); going('Next, ' + l.name + '.'); later('okT', function () { visit(ORDER[l.at], function () { tour = true; tellSum(l, l.name); }); }, reduce ? 0 : human(420)); } } : null; }
  for (i += 1; i < ORDER.length; i++) { k = ORDER[i]; var s0 = (STEPS[k] || [])[0]; if (s0 && !s0.go && !s0.act) return { q: labelOf(s0), fn: stepTo(k, labelOf(s0)) }; }
  return null;
}
function stepTo(k, label) { return function () { engaged(); jump(k, '', label); }; }
function walkOn() { var n = walkNext(S.ctx || ORDER[0]); if (!n) return; tour = true; n.fn(); }
function ahead(ctx) {
  if (!ctx) return null;
  if (HOME) return walkNext(lastAsked.to && SEC[lastAsked.to] ? lastAsked.to : ctx);
  if (tour) { var tn = walkNext(lastAsked.sec && SEC[lastAsked.sec] && pageName() !== 'work.html' ? lastAsked.sec : ctx); if (tn) return tn; }
  /* the words of an answer can be far down the page. The way on starts from the part the question belongs to, not from there */
  if (lastAsked.sec && SEC[lastAsked.sec]) ctx = lastAsked.sec;
  var st = (STEPS[ctx] || [])[0], dq;
  if (st && !st.had && !heard[labelOf(st)] && lastAsked.sec === ctx && lastAsked.tab !== null && tabOf(st) !== null && tabOf(st) > lastAsked.tab) return { q: labelOf(st), fn: function () { engaged(); hear(labelOf(st)); going(labelOf(st)); later('okT', function () { run(ctx, st, ''); }, human(480)); } };
  dq = deeper(ctx); if (dq) return { q: dq.item.q, fn: function () { engaged(); askMore(ctx, dq); } };
  for (var i = ORDER.indexOf(ctx) + 1; i > 0 && i < ORDER.length; i++) { var l = askable(ORDER[i], false).filter(function (x) { return !x.nav; }); if (l.length) return { q: l[0].label, fn: l[0].fn }; }
  var t = way(); return t ? { q: t.say, fn: function () { onward(); } } : null;
}
/* the site's own bars and menus. A case study keeps its opening words inside a <header> too: those are words like any other */
function inBar(e) {
  if (!e || !e.closest) return false; if (e.closest('nav,.ck,.mbar')) return true;
  var h = e.closest('header'); if (!h) return false; var p = w.getComputedStyle(h).position; return p === 'fixed' || p === 'sticky' || h.getBoundingClientRect().height < 130;
}
/* where the mouse is, or the words nearest to it when it rests in the empty space beside or between them */
var nigh = { k: '', e: null };
function blockAt() {
  var at = eye();
  var e = d.elementFromPoint(at.x, at.y), b = e && e.closest ? e.closest(BLOCKS) : null; if (b || HOME || (e && (root.contains(e) || inBar(e)))) return e;
  var k = w.scrollY + '|' + Math.round(at.y / 6) + '|' + Math.round(at.x / 30); if (nigh.k === k) return nigh.e || e;
  var best = null, far = 900, vh = VH(); Array.prototype.forEach.call(d.body.querySelectorAll('p,li,h1,h2,h3,h4,figure,dd'), function (x) {
    var r = x.getBoundingClientRect(); if (r.width < 60 || r.height < 14 || r.bottom < 40 || r.top > vh - 20) return;
    var gy = at.y < r.top ? r.top - at.y : at.y > r.bottom ? at.y - r.bottom : 0, gx = at.x < r.left ? r.left - at.x : at.x > r.right ? at.x - r.right : 0, m = gy + gx * 0.25;
    if (m < far && !root.contains(x) && !inBar(x) && vis(x) && !vis(x).hid) { far = m; best = x; }
  });
  nigh = { k: k, e: best }; return best || e;
}
/* no question for just these words: the next one in this part, or the first of the next part. At the end of the page, the next page */
/* the short film of a project on the Work page. Offered beside its button, until it has been opened */
var peeked = {};
d.addEventListener('click', function (e) { var t = e.target && e.target.closest ? e.target.closest('.wl-peek') : null; if (t) peeked[t.dataset.ex] = true; }, true);
function peekIn(e) { var a = e && pageName() === 'work.html' && e.closest ? e.closest('.wl-p,.wl-mc') : null, k = a ? a.querySelector('.wl-peek') : null; return k && !peeked[k.dataset.ex] && k.offsetHeight ? k : null; }
/* the small projects stand side by side: say which one */
function peekName(k) { var m = k.closest('.wl-mc'), p = m ? /^\s*([A-Z][a-z]+)\s*\u00b7/.exec(m.textContent) : null; return p ? p[1] + ' ' : ''; }
function openPeek(k) { return function () { engaged(); if (S.open) vanish('quick'); set({ hint: false }); k.click(); }; }
function peekFor(b) {
  var k = peekIn(b), r, q, g, raw; if (!k) return null; raw = '*peek:' + k.dataset.ex; if ((passedBy[raw] || 0) >= 2) return null;
  r = k.getBoundingClientRect(); if (r.top < 64 || r.bottom > VH() - 24) return null;
  q = b.getBoundingClientRect(); g = q.top > r.bottom ? q.top - r.bottom : r.top > q.bottom ? r.top - q.bottom : 0; if (g > (passedBy[raw] ? 150 : 300)) return null;
  return { q: 'Shall I open the ' + peekName(k) + 'sneak peek?', raw: raw, sec: S.ctx, part: raw, fn: openPeek(k), area: function () {
    var t = k.closest('.wl-p,.wl-mc').querySelector('h2,h3,h4'), a = t ? t.getBoundingClientRect() : r, z = k.parentElement.getBoundingClientRect();
    return { left: Math.max(0, Math.min(a.left, z.left) - 22), right: Math.min(VW(), Math.max(a.right, z.right) + 22), top: Math.max(0, Math.max(50, a.top) - 22), bottom: Math.min(VH(), z.bottom + 22) }; } };
}
function pick(b) {
  var pk = b ? peekFor(b) : null; if (pk) return pk;
  var p = pickHere(b), sec, i, l; if (p) return p;
  if (atEnd() && !HOME) { var t = way(); if (t) return { q: t.say, raw: '*way', sec: S.ctx, fn: function () { onward(); } }; }
  sec = b ? ptFind(b, eye().y, false).sec : null; sec = sec || S.ctx; if (!sec) return null;
  for (i = ORDER.indexOf(sec); i >= 0 && i < ORDER.length; i++) {
    l = askable(ORDER[i], ORDER[i] === sec).filter(function (x) { return !x.nav && !heard[x.label] && (passedBy[x.label] || 0) < 3; });
    if (l.length) return { q: (ORDER[i] === sec ? '' : 'Next: ') + l[0].label, raw: l[0].label, sec: sec, still: true, fn: l[0].fn };
  }
  return null;
}
var eyeY = 0;
function pickHere(b) {
  eyeY = eye().y;
  var sec = null, list, i, it; if (!b) return null;
  function ok2(q) { return q && !heard[q] && (passedBy[q] || 0) < 2; }
  if (HOME) {
    ORDER.forEach(function (k) { var e = boxEl(k); if (e && e.contains(b)) sec = k; }); if (!sec) return null;
    list = askable(sec, true).filter(function (x) { return !x.nav && ok2(x.label); }); if (!list.length) return null;
    var own = ptFind(b, eyeY, false), hit2 = own.how === 'own' && !ptr.roll && !ptr.out ? list.filter(function (x) { return x.label === own.it.q; })[0] : null, x0 = hit2 || list[0];
    return { q: x0.label, sec: sec, fn: function () { S.ctx = sec; x0.fn(); } };
  }
  /* over a film or a big picture: the first question about the project it belongs to */
  if (/^(FIGURE|IMG|VIDEO|CANVAS|SVG)$/i.test(b.tagName) && S.ctx) { var lm = askable(S.ctx, true).filter(function (x) { return !x.nav && ok2(x.label) && !passedBy[x.label]; })[0]; if (lm) return { q: lm.label, sec: S.ctx, fn: lm.fn }; return null; }
  var f = ptFind(b, eyeY, false), r = b.getBoundingClientRect();
  if ((ptr.roll || ptr.out) && f.sec) { var hf = headRect(f.sec), s1 = (STEPS[f.sec] || [])[0], q1 = s1 ? labelOf(s1) : ''; if (s1 && !s1.go && !s1.act && !s1.had && hf && hf.top > 50 && hf.top < VH() * 0.7 && ok2(q1) && !passedBy[q1]) return { q: q1, sec: f.sec, fn: function () { engaged(); hear(q1); going(q1); later('okT', function () { run(f.sec, s1, ''); }, human(480)); } }; }
  if (f.how === 'own' || f.how === 'near') {
    var c = []; ptItems().forEach(function (z) { if (!z.rg || !ok2(z.q)) return; var n = z.rg.commonAncestorContainer, l = firstLine(z.rg); if (!l) return; var inn = b.contains(n) || (n.contains(b) && z.rg.intersectsNode(b)); if (inn) c.push([Math.abs((l.top + l.bottom) / 2 - eyeY), z]); else if (z.sec === f.sec) { var g = l.bottom < r.top ? r.top - l.bottom : l.top - r.bottom; if (g < 150) c.push([400 + g, z]); } });
    c.sort(function (p, q) { return p[0] - q[0]; }); it = c.length ? c[0][1] : null; if (!it) return null;
    return { q: it.q, sec: it.sec, fn: function () { engaged(); if (it.it) askMore(S.ctx, { item: it.it, key: it.key, sec: it.sec }); else { hear(it.q); going(it.q); later('okT', function () { run(it.sec, it.st, ''); }, human(480)); } } };
  }
  return null;
}
var labelAt = 0, toldHere = {};
function minutes(sel) { var e = d.querySelector(sel), m = e ? /(\d+)\s*min/.exec(e.textContent) : null; return m ? m[1] : ''; }
function stepNamed(sec, row) { return function () { var st = (STEPS[sec] || []).filter(function (x) { return x.row === row; })[0]; engaged(); S.ctx = sec; if (st) { hear(row); going(row); later('okT', function () { run(sec, st, ''); }, reduce ? 0 : human(420)); } }; }
function press(e) { return e ? function () { engaged(); set({ hint: false }); e.click(); } : null; }
function playIt(v) { return v ? function () { engaged(); set({ hint: false }); var p = v.play(); if (p && p.catch) p.catch(function () {}); } : null; }
/* home: one line for each part, about something the visitor can do there */
var TELL = {
  'top': function () { return { q: 'Click his name. His whole career opens.', fn: press(d.getElementById('lh-name')) }; },
  'tree': function () { return birdCount().n ? null : { q: 'You can click this tree. Birds fly out.', fn: function () { engaged(); set({ hint: false }); var i = d.querySelector('.hv-art img'), r = i.getBoundingClientRect(); i.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: w, clientX: r.left + r.width / 2, clientY: r.top + r.height * 0.35 })); } }; },
  'work': function () { return { q: 'You can read his projects. I\u2019ll take you there.', fn: stepNamed('work', 'Open the Work page') }; },
  'writing': function () { return { q: 'His newest essays are further down. Shall we go?', fn: stepNamed('writing', 'Show me his latest essays') }; },
  'talks': function () { return { q: 'You can watch the concept video of this talk.', fn: stepNamed('talks', 'Show me the concept video') }; },
  'side projects': function () { return { q: 'You can read how he made Curiofinds.', fn: stepNamed('side projects', 'Open the Curiofinds story') }; },
  'film': function () { return { q: 'There is a short film in this picture. I can play it.', fn: stepNamed('film', 'Play the short film') }; },
  'essays': function () { var m = minutes('#writing a.blog-card'); return { q: m ? 'The top one is a ' + m + ' min read. I can open it.' : 'I can open the newest one for you.', fn: stepNamed('essays', 'Open the newest essay') }; },
  'curiocast': function () { var m = minutes('#curiocast .cc-ep'); return { q: m ? 'You can listen here. The first one is ' + m + ' min.' : 'You can listen here. I can press play.', fn: stepNamed('curiocast', 'Play the first episode') }; },
  'contact': function () { return { q: 'You can open his r\u00e9sum\u00e9 from here.', fn: stepNamed('contact', 'Open his r\u00e9sum\u00e9') }; }
};
/* the other pages: the things on them that can be used. [page, where it is, the line, what a press does] */
var USE = [
  ['auto-extraction.html', '.protoframe', 'This one works. Click Accept in it yourself.', null],
  ['about.html', '.car-p,[role="tablist"]', 'Click the three names. Each opens a part of his career.', null],
  ['about.html', 'figure.vid', 'You can play this film here.', function (e) { return playIt(e.querySelector('video')); }],
  ['curiofinds-story.html', '.films', 'These are short films, about 20 seconds each. Press play.', function (e) { return playIt(e.querySelector('.is-on video')); }],
  ['curiofinds-story.html', '.usefilm', 'You can watch the real product here, in 24 seconds.', function (e) { return playIt(e.querySelector('video')); }],
  ['sensitivity-paper.html', '.spec', function (e) { var l = e.querySelector('.lab.live'), m = l ? /\u00b7\s*(.+)$/.exec(tx(l)) : null; return m ? 'You can use this one: ' + m[1] + '.' : ''; }, null],
  ['sketchbook.html', 'main img,figure img', 'Click a board to see it bigger.', press],
  ['*', '.ae-listen', 'You can also listen to this page.', function (e) { return press(e.querySelector('.tb-play')); }]
];
function tellFor(b) {
  var i, u, l, k, e, r, t, best, y = eye().y;
  if (!toldHere['*walk'] && (HOME ? boxEl('top') === b : S.ctx === ORDER[0]) && walkNext(ORDER[0])) { toldHere['*walk'] = true; return { q: 'Shall I walk you through this page?', fn: function () { S.ctx = ORDER[0]; walkOn(); } }; }
  if (HOME) { var key = null; ORDER.forEach(function (o) { if (boxEl(o) === b) key = o; }); if (!key || toldHere[key] || !TELL[key]) return null; t = TELL[key](); if (!t) return null; toldHere[key] = true; return t; }
  for (i = 0; i < USE.length; i++) {
    u = USE[i]; if ((u[0] !== '*' && u[0] !== pageName()) || (toldHere[u[1]] && u[1] !== '.spec')) continue;
    l = d.querySelectorAll(u[1]); best = null;
    for (k = 0; k < l.length; k++) { e = l[k]; r = e.getBoundingClientRect(); if (!r.height || r.bottom < 90 || r.top > VH() - 60 || toldHere[u[1] + k]) continue; var g = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; if (g < 230 && (!best || g < best[1])) best = [e, g, k]; }
    if (!best) continue; t = typeof u[2] === 'function' ? u[2](best[0]) : u[2]; if (!t) continue;
    toldHere[u[1]] = toldHere[u[1] + best[2]] = true; return { q: t, fn: u[3] ? u[3](best[0]) : null };
  }
  /* nothing to use here: the short version of the project, then another question */
  var sm = sumFor(S.ctx); if (sm && !toldHere[sm.label]) { toldHere[sm.label] = true; return { q: 'Short on time? I can sum this up.', fn: sm.fn }; }
  if (onNow.q) { passedBy[onNow.q.raw || onNow.q.q] = 3; var p = pick(b); if (p && p.q !== onNow.q.q) return { q: p.q, fn: p.fn, plain: true }; }
  return null;
}
function tellNow(t, b) {
  var was = onNow.q, fn = t.fn || (was && was.fn) || function () { openCard(true); };
  set({ think: true, hint: false }); S.near = null;
  later('walkL', function () { set({ think: false }); if (S.open || onNow.b !== b) return; labelAt = Date.now(); S.near = { item: { q: t.q }, key: 'walk', tell: !t.plain, sec: S.ctx, fn: fn }; S.hintPos = null; showHint(t.q, true); clearTimeout(T.hint); if (!S.hint && was) onNow.b = null; }, 620);
}
function walkLabel(now) {
  if (S.hint && S.hintText !== 'Ask me' && !onLabel()) return;
  var over = ptr.out || ptr.roll || (now - lastScroll > 300 && now - ptr.at > 200) ? blockAt() || d.body : ptr.el;
  if (ptr.y === null || !over || root.contains(over) || nearCurio() || coming()) return;
  var b = over.closest ? over.closest(BLOCKS) : null; if (b && (inBar(b) || root.contains(b))) b = null;
  /* on the home page a whole section counts, also the space between its lines */
if (HOME) { var hs = null, hd = 1e9, hy = eye().y; ORDER.forEach(function (k) { var e = boxEl(k), q = e ? e.getBoundingClientRect() : null; if (!q || !q.height || q.bottom < 70 || q.top > VH() - 50) return; var g = b && e.contains(b) ? -1 : hy < q.top ? q.top - hy : hy > q.bottom ? hy - q.bottom : 0; if (g < hd) { hd = g; hs = e; } }); b = hs; }
  /* resting in the space between two parts: Curio goes over to the nearest one */
  if (b && !ptr.roll && !ptr.out && now - Math.max(ptr.still, lastScroll) > REST) { var br2 = b.getBoundingClientRect(), y0 = eye().y, lo = Math.max(110, br2.top + 34), hi = Math.max(lo, Math.min(VH() - 130, br2.bottom - 20)); ptr.pull = y0 < lo || y0 > hi ? Math.max(lo, Math.min(hi, y0)) : ptr.out ? y0 : null; }
  if (b && (ptr.roll || ptr.out) && now - lastScroll > REST && b !== onNow.b) ptr.pull = besideTitle(b);
  /* Curio or the page has moved: is the label still clear of the words? */
  var at = Math.round(S.y) + '@' + w.scrollY;
  if (!HOME && S.hint && S.near && (S.near.key === 'walk' || S.near.key === 'tip') && !fol.go && now - lastScroll > 320 && at !== onNow.at) { onNow.at = at; showHint(S.hintText, true); clearTimeout(T.hint); if (!S.hint) { tipEnd = 0; return; } }
  if (tipEnd) { if (now < tipEnd && S.hint && S.hintText === TIP && lastScroll < tipEnd - 5000) return; tipEnd = 0; onNow.b = null; S.near = null; if (S.hint) set({ hint: false }); return; }
  var rest = now - Math.max(ptr.still, lastScroll);
  /* the mouse has left the words the label is about: the label goes, after the time it takes to come over to Curio */
  if (b === onNow.b) onNow.off = 0; else if (!onNow.off) onNow.off = now;
  if (onNow.off && now - onNow.off > 700 && S.hint && onLabel() && S.near.key === 'walk') { S.near = null; onNow.b = null; onNow.q = null; set({ hint: false }); }
  if (b && b === onNow.b && !S.think && rest > 5600 && now - labelAt > 5200 && onNow.told !== b) { onNow.told = b; var tl = tellFor(b); if (tl) { tellNow(tl, b); return; } }
  if (b !== onNow.b && rest > REST) {
    onNow.b = b; var n = b ? pick(b) : null; onNow.q = n;
    if (n && onLabel() && S.near.key === 'walk' && S.near.item.q === n.q) { S.near.fn = n.fn; return; }
    if (S.hint) { S.near = null; set({ hint: false }); }
    var n9 = n; if ((!n || n.still) && b && tipDue(now)) {
      S.near = { item: { q: TIP }, key: 'tip' }; S.hintPos = null; showHint(TIP, true);
      if (S.hint && S.hintText === TIP) { tipSaid = true; tipEnd = now + 5000; try { w.sessionStorage.setItem('curioTip', String((+w.sessionStorage.getItem('curioTip') || 0) + 1)); } catch (e) {} n = onNow.q = null; } else { S.near = null; tipFrom = now; n = n9; }
    }
    if (n) { var born = now, seenNow = scanPart(n.part || n.sec, b, n.area ? n.area() : null); set({ think: true }); later('walkL', function () { set({ think: false }); if (S.open || onNow.q !== n) return; if (lastScroll > born) { onNow.b = null; return; } passedBy[n.raw || n.q] = (passedBy[n.raw || n.q] || 0) + 1; labelAt = Date.now(); S.near = { item: { q: n.q }, key: 'walk', sec: n.sec, fn: n.fn }; S.hintPos = null; showHint(n.q, true); clearTimeout(T.hint); }, seenNow ? 1250 : S.hint ? 420 : 380); }
  }
}
function human(ms) { return Math.round(ms * (0.88 + Math.random() * 0.26)); }

/* ---------- DOM ---------- */
function el(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
var root = el('div'); root.id = 'curio-root'; root.setAttribute('data-curio', '');
var probe = el('i', 'curio-probe'); root.appendChild(probe);
var hlLayer = el('div', 'curio-hls'); hlLayer.setAttribute('aria-hidden', 'true'); root.appendChild(hlLayer);
var card = el('div', 'curio-card'); card.hidden = true;
card.appendChild(el('div', 'curio-glow'));
var panel = el('div', 'curio-panel'); card.appendChild(panel);
var headRow = el('div', 'curio-head'); panel.appendChild(headRow);
var whereEl = el('span', 'curio-name', 'Curio'); var whereSub = el('span', 'curio-where'); whereEl.appendChild(whereSub); headRow.appendChild(whereEl);
var closeBtn = el('button', 'curio-x'); closeBtn.type = 'button'; closeBtn.setAttribute('aria-label', 'Close Curio\u2019s card');
closeBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"></path></svg>';
headRow.appendChild(closeBtn);
var scrollEl = el('div', 'curio-scroll'); panel.appendChild(scrollEl);
var textP = el('p', 'curio-text'); var textSpan = el('span'); textSpan.setAttribute('aria-hidden', 'true'); var caret = el('span', 'curio-caret'); caret.setAttribute('aria-hidden', 'true');
var srSpan = el('span', 'curio-sr'); srSpan.setAttribute('role', 'status'); srSpan.setAttribute('aria-live', 'polite');
textP.appendChild(textSpan); textP.appendChild(caret); textP.appendChild(srSpan); scrollEl.appendChild(textP);
var noteP = el('p', 'curio-note'); scrollEl.appendChild(noteP);
var expEl = el('div', 'curio-exp');
EXP.forEach(function (j) { var r = el('div', 'curio-job'); var a = el('span'); a.appendChild(el('b', null, j[0])); a.appendChild(el('i', null, j[1])); r.appendChild(a); r.appendChild(el('em', null, j[2])); expEl.appendChild(r); });
scrollEl.appendChild(expEl);
var sumEl = el('dl', 'curio-sum'); scrollEl.appendChild(sumEl);
var askP = el('p', 'curio-ask'); scrollEl.appendChild(askP);
var offer = el('div', 'curio-offer'); var okBtn = el('button', 'curio-ok', 'OK'); okBtn.type = 'button'; var noBtn = el('button', 'curio-no', 'Not now'); noBtn.type = 'button';
var moreBtn = el('button', 'curio-no curio-more', 'Something else'); moreBtn.type = 'button';
var backBtn = el('button', 'curio-no curio-back', 'Take me back'); backBtn.type = 'button';
offer.appendChild(okBtn); offer.appendChild(noBtn); offer.appendChild(backBtn); offer.appendChild(moreBtn); panel.appendChild(offer);
var deepRow = el('button', 'curio-row curio-deep'); deepRow.type = 'button'; var deepTx = el('span'), deepAr = el('span', null, '\u2192'); deepAr.setAttribute('aria-hidden', 'true'); deepRow.appendChild(deepTx); deepRow.appendChild(deepAr); panel.insertBefore(deepRow, offer);
/* the thing being said now, and the one about to be said */
var curIt = null, nextIt = null, planIt = null;
var SRC_PAGE = { 'About page': 'about.html', 'Work page': 'work.html', 'Curiofinds page': 'curiofinds-story.html', 'Zhero page': 'zhero.html', 'Sensitivity page': 'sensitivity-scroll.html', 'Search case study': 'search.html' };
var noteKey = null;
function putNote(note) {
  var m = /^From the (.+ (?:page|case study))\.$/.exec(note || ''), to = m && SRC_PAGE[m[1]], k = note + '|' + (curIt && curIt.spot || ''); if (k === noteKey) return; noteKey = k;
  if (!to || w.location.pathname.slice(-to.length) === to) { noteP.textContent = note; return; }
  noteP.textContent = 'From the '; var a = el('a', null, m[1]); a.href = './' + to + (curIt && curIt.spot || ''); noteP.appendChild(a); noteP.appendChild(d.createTextNode('.'));
}
deepRow.addEventListener('click', function () { var dq = ahead(S.ctx); if (dq) dq.fn(); });
var rowsWrap = el('div', 'curio-rowswrap'); var rowsEl = el('div', 'curio-rows'); rowsWrap.appendChild(rowsEl);
var foot = el('div', 'curio-foot'); var browseBtn = el('button', 'curio-no curio-browse', 'Just browse'); browseBtn.type = 'button';
var turnBtn = el('button', 'curio-no curio-turn', 'More questions'); turnBtn.type = 'button';
foot.appendChild(browseBtn); foot.appendChild(turnBtn); rowsWrap.appendChild(foot); panel.appendChild(rowsWrap);
root.appendChild(card);
var btn = el('button', 'curio-btn'); btn.type = 'button'; btn.setAttribute('aria-label', 'Curio, Amrit\u2019s agent. Press to ask it about this page.'); btn.setAttribute('aria-expanded', 'false');
btn.style.opacity = '0'; var hintEl = el('span', 'curio-hint'); hintEl.setAttribute('aria-hidden', 'true'); btn.appendChild(hintEl);
var bob = el('span', 'curio-body curio-bob'); var ball = el('span', 'curio-ball'); ball.setAttribute('aria-hidden', 'true'); var img = el('img'); img.alt = ''; img.draggable = false; img.src = IMG; var face = el('span', 'curio-face'); face.appendChild(img); var eyeL = el('i', 'curio-eye curio-eye-l'), eyeR = el('i', 'curio-eye curio-eye-r'); face.appendChild(eyeL); face.appendChild(eyeR); bob.appendChild(face); bob.appendChild(ball);
/* the small shadow on the ground: it stays put while Curio floats above it */
var shade = el('span', 'curio-shade'); shade.setAttribute('aria-hidden', 'true'); btn.appendChild(shade); btn.appendChild(bob);
root.appendChild(btn);

/* ---------- geometry. The page is drawn at 90% on wide screens, so positions are measured, never assumed ---------- */
var cal = { ox: 0, oy: 0, k: 1 };
var vpEl = el('i'); vpEl.setAttribute('data-curio', ''); vpEl.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;pointer-events:none';
function VW() { var r = vpEl.getBoundingClientRect(); return r.left > 200 ? r.left : w.innerWidth; }
function VH() { var r = vpEl.getBoundingClientRect(); return r.top > 200 ? r.top : w.innerHeight; }
function calibrate() {
  /* some pages are drawn at 90% without saying so in a variable: measure it, so Curio is the same size everywhere */
  if (!HOME) { var z = parseFloat(w.getComputedStyle(d.documentElement).zoom) || 1, want = (z > 0.2 && z < 5 && Math.abs(z - 1) > 0.001) ? String(Math.round(1e5 / z) / 1e5) : ''; if (root.style.zoom !== want) root.style.zoom = want; }
  var r0 = root.getBoundingClientRect(), r1 = probe.getBoundingClientRect();
  var k = (r1.left - r0.left) / 1000; cal = { ox: r0.left, oy: r0.top, k: (k > 0.2 && k < 5) ? k : 1 };
}
function px(v, axis) { return ((v - (axis === 'y' ? cal.oy : cal.ox)) / cal.k) + 'px'; }
function rectOf(sel) { var e = typeof sel === 'string' ? d.querySelector(sel) : sel; return e ? e.getBoundingClientRect() : null; }
/* on the Work page a project begins with its film; the title comes under it */
function startOf(h) { var a = h.closest ? h.closest('article') : null; return a && a.querySelector(HEADSEL) === h && a.getBoundingClientRect().top < h.getBoundingClientRect().top - 160 ? a : null; }
function boxRect(key) {
  var sc = SEC[key]; if (!sc) return null;
  if (sc.box) return rectOf(sc.box);
  var a = sc.el.getBoundingClientRect(); if (!a.width && !a.height) return null;
  if (sc.start) { var a0 = sc.start.getBoundingClientRect(); a = { left: a.left, right: a.right, top: a0.top, bottom: a.bottom, width: a.width, height: a.bottom - a0.top }; }
  var b = sc.next ? (startOf(sc.next) || sc.next).getBoundingClientRect() : null;
  var bottom = Math.max(a.bottom, (b && (b.width || b.height)) ? b.top - 1 : a.bottom + 1600);
  return { left: a.left, right: a.right, top: a.top, bottom: bottom, width: a.width, height: bottom - a.top };
}
function headRect(key) { var sc = SEC[key]; if (!sc) return null;
  if (sc.start) { var h0 = sc.el.getBoundingClientRect(); if (h0.top > VH() * 0.6) { var t0 = Math.max(sc.start.getBoundingClientRect().top + 34, 100); return { left: h0.left, right: h0.right, top: t0, bottom: t0 + 40, width: h0.width, height: 40 }; } }
  return sc.head ? rectOf(sc.head) : sc.el.getBoundingClientRect(); }
function boxEl(key) { var sc = SEC[key]; return sc && sc.box ? d.querySelector(sc.box) : null; }
function secEl(key) { var sc = SEC[key]; if (!sc) return null; return sc.box ? d.querySelector(sc.box) : sc.el; }
var AUTO = { col: null, desc: '' };
function colRect() {
  if (HOME) return rectOf('main#work section.hv');
  if (!AUTO.col) return null;
  /* the page's text column, kept as distances from the left of the page so one rail serves the whole page */
  var base = d.documentElement.getBoundingClientRect().left;
  return { left: base + AUTO.col.left, right: base + AUTO.col.right, top: 0, bottom: VH() };
}
function treeRect() { return rectOf('.hv-art img'); }
function hit(a, b) { return a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1; }
/* every line of text and every picture now on screen: the things Curio must not rest on */
function boxes() {
  if (boxesCache) return boxesCache;
  var out = [], vh = VH(), vw = VW();
  function add(r, word) { if (r.width > 1 && r.height > 1 && r.bottom > -40 && r.top < vh + 40 && r.right > 0 && r.left < vw) out.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, tx: !!word }); }
  if (!HOME) { boxesCache = scan(false); return boxesCache; }
  ['#sheet', '#rf2'].forEach(function (sel) {
    var host = d.querySelector(sel); if (!host) return;
    var hr = host.getBoundingClientRect(); if (hr.bottom < -40 || hr.top > vh + 40) return;
    var tw = d.createTreeWalker(host, NodeFilter.SHOW_TEXT, null), n, rg = d.createRange();
    while ((n = tw.nextNode())) {
      if (!/\S/.test(n.nodeValue)) continue;
      var pe = n.parentElement; if (!pe || pe.closest('script,style,[hidden]')) continue;
      var pr = pe.getBoundingClientRect(); if (pr.bottom < -40 || pr.top > vh + 40 || (!pr.width && !pr.height)) continue;
      rg.selectNodeContents(n); var rs = rg.getClientRects(); for (var i = 0; i < rs.length; i++) add(rs[i], true);
    }
    var media = host.querySelectorAll('img,video,canvas,.lh-viz,.cc-play,.lh-chip'); for (var m = 0; m < media.length; m++) add(media[m].getBoundingClientRect());
  });
  var ck = d.querySelector('.ck'); if (ck) add(ck.getBoundingClientRect());
  boxesCache = out; return out;
}
/* ---------- reading a page that is not the home page ---------- */
var visMap = null, fixAnc = null, pageBg = null;
var VFULL = { l: -1e9, t: -1e9, r: 1e9, b: 1e9, hid: false, fx: false }, VFIX = { l: -1e9, t: -1e9, r: 1e9, b: 1e9, hid: false, fx: true }, VHID = { l: 0, t: 0, r: 0, b: 0, hid: true, fx: false };
/* the part of an element that can really be seen: nothing inside a hidden parent, and only what its clipping parents let through */
function vis(e) {
  if (!e || e === d.body || e === d.documentElement) return VFULL;
  var c = visMap.get(e); if (c) return c;
  var p = vis(e.parentElement), cs = w.getComputedStyle(e), out;
  if (p.hid || cs.display === 'none') out = VHID;
  else {
    out = cs.position === 'fixed' ? VFIX : p;
    var ox = cs.overflowX !== 'visible', oy = cs.overflowY !== 'visible';
    if (ox || oy) { var r = e.getBoundingClientRect(); out = { l: ox ? Math.max(out.l, r.left) : out.l, r: ox ? Math.min(out.r, r.right) : out.r, t: oy ? Math.max(out.t, r.top) : out.t, b: oy ? Math.min(out.b, r.bottom) : out.b, hid: false, fx: out.fx }; }
  }
  visMap.set(e, out); return out;
}
function clearCol(c) { return !c || c === 'transparent' || /,\s*0\)$/.test(c); }
var SKIPTAG = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, HEAD: 1, LINK: 1, META: 1, OPTION: 1 };
var MEDIATAG = { IMG: 1, VIDEO: 1, CANVAS: 1, IFRAME: 1, SVG: 1, OBJECT: 1, EMBED: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1 };
/* every line of text, every picture and every drawn box. all = the whole page, otherwise only what is near the screen */
function scan(all) {
  var out = [], vh = VH(), vw = VW(), el2, a, i;
  visMap = new Map();
  if (!fixAnc) {
    fixAnc = new WeakSet(); var every = d.body.getElementsByTagName('*');
    for (i = 0; i < every.length; i++) { el2 = every[i]; if (w.getComputedStyle(el2).position === 'fixed') for (a = el2.parentElement; a && !fixAnc.has(a); a = a.parentElement) fixAnc.add(a); }
    pageBg = [w.getComputedStyle(d.body).backgroundColor, w.getComputedStyle(d.documentElement).backgroundColor];
  }
  function push(r, v, word, tap) {
    if (v.hid) return;
    var l = Math.max(r.left, v.l), rr = Math.min(r.right, v.r), t = Math.max(r.top, v.t), b = Math.min(r.bottom, v.b);
    if (rr - l <= 1 || b - t <= 1) return;
    if (!all && (b < -40 || t > vh + 40 || rr <= 0 || l >= vw)) return;
    out.push({ left: l, right: rr, top: t, bottom: b, fx: v.fx, tx: !!word, tap: !!tap });
  }
  var tw = d.createTreeWalker(d.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function (nd) {
    if (nd.nodeType === 3) return /\S/.test(nd.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    var tg = nd.tagName.toUpperCase();
    if (nd.hidden || SKIPTAG[tg] || nd.hasAttribute('data-curio')) return NodeFilter.FILTER_REJECT;
    var er = nd.getBoundingClientRect();
    if (!er.width && !er.height) return w.getComputedStyle(nd).display === 'none' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    if (!all && (er.bottom < -300 || er.top > vh + 300) && !fixAnc.has(nd)) return NodeFilter.FILTER_REJECT;
    var cs = w.getComputedStyle(nd);
    if (cs.display === 'none') return NodeFilter.FILTER_REJECT;
    var seen = cs.visibility !== 'hidden', v;
    if (MEDIATAG[tg]) {
      v = vis(nd.parentElement);
      /* a see-through layer over the whole screen is not content */
      if (seen && !(er.width >= vw * 0.8 && er.height >= vh * 0.8 && cs.pointerEvents === 'none')) push(er, cs.position === 'fixed' ? VFIX : v);
      return NodeFilter.FILTER_REJECT;
    }
    /* ruled lines: a border on any side, or a box that is itself a hairline */
    if (seen) {
      var bt = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0, bl = parseFloat(cs.borderLeftWidth) || 0, bq = parseFloat(cs.borderRightWidth) || 0;
      if (bt || bb || bl || bq) {
        var bv = cs.position === 'fixed' ? VFIX : vis(nd.parentElement);
        if (bt && cs.borderTopStyle !== 'none' && !clearCol(cs.borderTopColor)) push({ left: er.left, right: er.right, top: er.top, bottom: er.top + Math.max(2, bt) }, bv);
        if (bb && cs.borderBottomStyle !== 'none' && !clearCol(cs.borderBottomColor)) push({ left: er.left, right: er.right, top: er.bottom - Math.max(2, bb), bottom: er.bottom }, bv);
        if (bl && cs.borderLeftStyle !== 'none' && !clearCol(cs.borderLeftColor)) push({ left: er.left, right: er.left + Math.max(2, bl), top: er.top, bottom: er.bottom }, bv);
        if (bq && cs.borderRightStyle !== 'none' && !clearCol(cs.borderRightColor)) push({ left: er.right - Math.max(2, bq), right: er.right, top: er.top, bottom: er.bottom }, bv);
      }
      if ((er.height <= 4 || er.width <= 4) && !clearCol(cs.backgroundColor) && cs.backgroundColor !== pageBg[0] && cs.backgroundColor !== pageBg[1]) push({ left: er.left, right: Math.max(er.right, er.left + 2), top: er.top, bottom: Math.max(er.bottom, er.top + 2) }, cs.position === 'fixed' ? VFIX : vis(nd.parentElement));
    }
    /* a drawn box: a card, a panel, a mock-up. Page-wide bands and page-tall wrappers are the page itself, not content */
    if (seen && er.width < vw * 0.92 && er.height <= vh * 2.5) {
      var bg = cs.backgroundColor;
      if ((bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' && bg !== pageBg[0] && bg !== pageBg[1]) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || (parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderLeftWidth) > 0 && cs.borderTopStyle !== 'none')) {
        v = vis(nd.parentElement); push(er, cs.position === 'fixed' ? VFIX : v, false, nd.closest('a,button,summary,[role="button"]'));
      }
    }
    return NodeFilter.FILTER_SKIP;
  } }), n, rg = d.createRange();
  while ((n = tw.nextNode())) {
    var pe = n.parentElement; if (!pe) continue;
    var pv = vis(pe); if (pv.hid || w.getComputedStyle(pe).visibility === 'hidden') continue;
    rg.selectNodeContents(n); var tapIn = pe.closest('a,button,summary,[role="button"]'), rs = rg.getClientRects(); for (i = 0; i < rs.length; i++) push(rs[i], pv, true, tapIn);
  }
  return out;
}
/* something laid over the whole page (a film, a lightbox): Curio keeps out of its way */
function covered() {
  var vw = VW(), vh = VH(), e = d.elementFromPoint(vw / 2, vh / 2);
  for (; e && e !== d.body && e !== d.documentElement; e = e.parentElement) {
    if (e.hasAttribute('data-curio')) return false;
    if (w.getComputedStyle(e).position === 'fixed') { var r = e.getBoundingClientRect(); if (r.width >= vw * 0.7 && r.height >= vh * 0.7) return true; }
  }
  return false;
}
/* where the page's content ends on each side. A side strip counts as empty when content reaches into it for less than an eighth of the page's height */
function autoCol() {
  calibrate(); fixAnc = null;
  var rs = scan(true), doc = d.documentElement.getBoundingClientRect(), vw = VW(), H = Math.max(1, doc.height), items = [];
  rs.forEach(function (r) { if (!r.fx && r.right - r.left < vw * 0.92 && r.right > 0 && r.left < vw) items.push(r); });
  if (items.length < 3) { AUTO.col = null; return; }
  function edge(right) {
    var vals = items.map(function (r) { return Math.round(right ? r.right : -r.left); }).sort(function (x, y) { return y - x; }), uniq = [];
    vals.forEach(function (v) { if (!uniq.length || uniq[uniq.length - 1] - v > 3) uniq.push(v); });
    var best = uniq[0];
    for (var i = 1; i < uniq.length; i++) {
      var c = uniq[i], iv = [], len = 0, s0 = null, e0 = null;
      items.forEach(function (r) { if ((right ? r.right : -r.left) > c + 3) iv.push([r.top, r.bottom]); });
      iv.sort(function (x, y) { return x[0] - y[0]; });
      iv.forEach(function (q) { if (s0 === null) { s0 = q[0]; e0 = q[1]; } else if (q[0] <= e0) e0 = Math.max(e0, q[1]); else { len += e0 - s0; s0 = q[0]; e0 = q[1]; } });
      if (s0 !== null) len += e0 - s0;
      if (len > H * 0.125) break;
      best = c;
    }
    return right ? best : -best;
  }
  var L = Math.max(0, edge(false)), R = Math.min(vw, edge(true));
  AUTO.col = { left: L - doc.left, right: R - doc.left };
  /* and where the running text ends: the line that at least half of it stays inside */
  var ps = [], all = 0, sum = 0; AUTO.words = 0; var lefts = [];
  d.body.querySelectorAll('p,li').forEach(function (e) { if (e.closest('[data-curio]') || e.textContent.length < 80 || !readable(e)) return; var rg = d.createRange(); rg.selectNodeContents(e); var r = rg.getBoundingClientRect(); if (r.height > 10 && r.right < vw) { ps.push([r.right - doc.left, r.height]); lefts.push(r.left - doc.left); all += r.height; } });
  ps.sort(function (x, y) { return x[0] - y[0]; }); for (var pi = 0; pi < ps.length && sum < all * 0.5; pi++) { sum += ps[pi][1]; AUTO.words = ps[pi][0]; }
  lefts.sort(function (x, y) { return x - y; }); AUTO.words0 = lefts.length ? lefts[Math.floor(lefts.length * 0.4)] : 0;
  /* a margin that holds a fixed list (the chapters) is not empty */
  var vhh = VH();
  function taken(right) {
    var iv = 0, seen = [];
    rs.forEach(function (r) { if (r.fx && (right ? r.left >= R - 4 : r.right <= L + 4)) seen.push([Math.max(0, r.top), Math.min(vhh, r.bottom)]); });
    seen.sort(function (x, y) { return x[0] - y[0]; }); var e1 = 0;
    seen.forEach(function (q) { if (q[1] > e1) { iv += q[1] - Math.max(e1, q[0]); e1 = q[1]; } });
    return iv > vhh * 0.4;
  }
  /* one rail: the side with more room */
  var home = (L > (vw - R) + 60 && !taken(false)) || taken(true) ? 'left' : 'right';
  S.home = home; if (!mounted) S.side = home;
}
function free(r) { var b = boxes(); for (var i = 0; i < b.length; i++) if (hit(r, b[i])) return false; return true; }
function boxAt(x, y, wd, ht) { return { left: x, top: y, right: x + wd, bottom: y + ht }; }

/* ---------- state plumbing ---------- */
function set(patch, cb) { for (var key in patch) S[key] = patch[key]; render(); if (cb) cb(); }
function later(name, fn, ms) { clearTimeout(T[name]); T[name] = setTimeout(fn, ms); }
/* the next thing Curio could tell at a place: the first one the visitor has not had yet */
function nextStep(sec) { var list = STEPS[sec] || []; for (var i = 0; i < list.length; i++) if (!list[i].had) return list[i]; return null; }
/* Curio asks one question at a place. Once the visitor has had an answer there, it does not ask the next one: they choose */
function firstAsk(sec) { return sec && !S.declined[sec] && !S.prog[sec] ? nextStep(sec) : null; }
function corner() { return S.layout === 'corner'; }

/* where Curio may sit: a side margin beside the content column, with room for its card */
function off() { return w.innerWidth < 300; }
/* phones and tablets have no empty margin: there Curio is small and stays in the bottom right corner. It never opens its card by itself there */
function compact() { return w.innerWidth < 981 || coarse || (!HOME && w.innerWidth < 1100); }
var PH = 52, PGAP = 14;
/* the corner may be taken: a page's own fixed buttons, the cookie note, or a link the visitor may want to press. Then Curio sits just above it.
   Returns how far to go up, or -1 when a sheet or a film is over the page */
function phoneLift() {
  var vw = VW(), vh = VH(), up = 0;
  for (var pass = 0; pass < 6; pass++) {
    var r = { left: vw - PGAP - PH, right: vw - PGAP, bottom: vh - PGAP - up }, hitTop = null; r.top = r.bottom - PH;
    for (var ix = 0; ix < 3; ix++) for (var iy = 0; iy < 3; iy++) {
      var es = d.elementsFromPoint(r.left + 3 + ix * (PH - 6) / 2, r.top + 3 + iy * (PH - 6) / 2);
      for (var i = 0; i < es.length; i++) {
        var e = es[i]; if (e === d.body || e === d.documentElement) break; if (e.closest('[data-curio]')) continue;
        var fx = null; for (var a = e; a && a !== d.body; a = a.parentElement) if (w.getComputedStyle(a).position === 'fixed') { fx = a; break; }
        var tap = fx || (up < 110 ? e.closest('a,button,input,select,textarea,summary,[role="button"]') : null); if (!tap) continue;
        var q = tap.getBoundingClientRect();
        if (fx && q.height > vh * 0.4) return -1;
        /* a whole row or card that is a link stays easy to press beside Curio: only small targets count */
        if (!fx && (q.height > 120 || q.width > vw * 0.6)) continue;
        if (hitTop === null || q.top < hitTop) hitTop = q.top;
      }
    }
    if (hitTop === null) break;
    up = Math.max(up + 6, Math.round(vh - PGAP - hitTop + 8));
    if (up > vh * 0.4) { up = 0; break; }
  }
  return up;
}
function place(yWanted, side) {
  var vw = VW(), vh = VH(), col = colRect();
  var y = Math.min(Math.max(84, yWanted), vh - 108);
  if (!col) return cornerSpot();
  var right = (side || S.home) === 'right', m = right ? vw - col.right : col.left;
  if (m >= 436) return { x: right ? col.right + 28 : col.left - 116, y: y, layout: 'side', cw: 300 };
  if (m >= 290) return { x: right ? col.right + 18 : col.left - 106, y: y, layout: 'stack', cw: Math.min(300, Math.floor(m - 26)) };

  /* no room at the side (a small laptop, or a page with wide pictures): Curio stays at the edge of the window, beside the same words, and may cover a little */
  var ex = m >= 114 ? m - 106 : 0;
  return { x: right ? vw - 98 - Math.max(0, ex - 8) : 10 + Math.max(0, ex - 8), y: y, layout: 'stack', cw: 264, tight: true, edge: true };
}
function cornerSpot() {
  if (compact()) { var lf = phoneLift(); return { x: VW() - PGAP - PH, y: VH() - PGAP - PH - Math.max(0, lf), layout: 'corner', cw: 320, lift: Math.max(0, lf), gone: lf < 0 }; }
  var vw = VW(), vh = VH(), x = vw - 92, y = vh - 92, ck = d.querySelector('.ck.on');
  if (ck) { var r = ck.getBoundingClientRect(); if (r.width && r.right > x && r.top < vh) y = Math.max(84, r.top - 96); }
  return { x: x, y: y, layout: 'corner', cw: 300 };
}
function overlayOpen() { return !!d.querySelector('.ov.on,.ov.open,.lh-ov.on') || d.documentElement.classList.contains('lh-lock'); }
/* beside the tree, on its right, with room between them: that part of the column is empty */
var TREE_GAP = 72, treeClick = 0;
/* the visitor is setting birds free: Curio takes a few steps back, to the margin at the height of the tree, and watches. It stays there afterwards */
function playing() { return Date.now() - treeClick < 7000; }
function placeTree(r) {
  if (treeClick) return place(r.top + r.height * 0.3, S.home);
  var base = place(r.top + 8, S.home), vw = VW();
  if (base.layout !== 'corner' && r.right + TREE_GAP + 404 <= vw && S.home === 'right') return { x: r.right + TREE_GAP, y: Math.min(Math.max(84, r.top + 8), VH() - 108), layout: 'side', beside: true, cw: 300 };
  return base;
}
/* the discipline: if the spot is on top of something, slide to the nearest clear spot in the same margin */
/* the length of the answer about to be given, and about how tall its card will be */
var planLen = 0, planMore = 0;
function tallOf(cw) { return planMore + (cw < 290 ? 140 : 132) + Math.ceil(planLen * 8.2 / (cw - 36)) * 23; }
function cardRoom(cw) { return Math.max(cw >= 280 ? 380 : 440, planLen ? tallOf(cw) : 0); }
var walkNow = false;
function nestFree(x, yy, t, side) {
  if (HOME || !t || walkNow) return free(boxAt(x - 6, yy - 10, 100, 104));
  /* on other pages Curio also keeps a little air between itself and whatever is nearest */
  var inner = t.tight ? 8 : 16, toRight = side !== 'left';
  if (!free(boxAt(x - (toRight ? inner : 16), yy - 22, 104 + inner, 130))) return false;
  var vw = VW(), vh = VH(), cw = t.cw || 300, H = cardRoom(cw), right = toRight, xs, es, i, j, air = t.tight ? 6 : 8;
  if (t.layout === 'side') { xs = [right ? x + 96 : x - cw - 8]; es = [[yy - 6, 0], [yy + 94, 1]]; }
  else { xs = right ? [x, vw - cw - 8] : [x + 88 - cw, 8]; es = [[yy + 96, 0], [yy - 8, 1]]; }
  for (i = 0; i < xs.length; i++) for (j = 0; j < es.length; j++) {
    var cx = Math.min(Math.max(8, xs[i]), Math.max(8, vw - cw - 8)), top = es[j][1] ? es[j][0] - H : es[j][0];
    if (top >= 8 && top + H <= vh - 8 && free(boxAt(cx - air, top - 8, cw + 2 * air, H + 16))) return true;
  }
  return false;
}
function clearY(x, y, t, side) {
  var vh = VH(), lo = 84, hi = vh - 108;
  /* Curio's footprint includes the room it needs to bob. On other pages its card must have clear room too */
  function ok(yy) { return nestFree(x, yy, t, side); }
  if (ok(y)) return y;
  for (var step = 12; step <= 420; step += 12) {
    var dn = y + step, up = y - step;
    if (dn <= hi && ok(dn)) return dn;
    if (up >= lo && ok(up)) return up;
  }
  return null;
}

function over(a, b) { return Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)); }
/* words count most, the words being pointed at far more; pictures and panels less */
function weigh(r) {
  var b = boxes(), sum = 0, i, ls;
  for (i = 0; i < b.length; i++) sum += over(r, b[i]) * (b[i].fx || b[i].tap ? 8 : b[i].tx ? 1.6 : 0.6);
  if (hlRange) { ls = lineRects(hlRange); for (i = 0; i < ls.length; i++) sum += over(r, ls[i]) * 9; }
  return sum;
}
function textUnder(r) { var b = boxes(), sum = 0; for (var i = 0; i < b.length; i++) if (b[i].tx) sum += over(r, b[i]); return sum; }
function leastY(t, side) {
  var vw = VW(), vh = VH(), cw = t.cw || 280, H = Math.min(planLen ? tallOf(cw) : 176, vh - 120), bx = side === 'left' ? Math.max(8, Math.min(t.x, 8)) : Math.min(t.x, vw - cw - 8), best = null;
  for (var yy = 84; yy <= vh - 108; yy += 12) {
    var ball = weigh(boxAt(t.x - 6, yy - 14, 100, 116)) * 2, cost = 1e12, cov = 0;
    [[yy + 96, 0], [yy - 8 - H, 1]].forEach(function (q) {
      if (q[0] < 8 || q[0] + H > vh - 8) return;
      var bb = boxAt(bx, q[0], cw, H), k = weigh(bb); if (k < cost) { cost = k; cov = textUnder(bb) / (cw * H); }
    });
    if (cost === 1e12) continue;
    cost += ball + Math.abs(yy - t.y) * 9;
    if (!best || cost < best.cost) best = { y: yy, cost: cost, cover: cov };
  }
  return best || { y: t.y, cover: 1 };
}

/* beside the words themselves. Pictures on the project pages are wider than the text, so there is more room next to a paragraph than at the edge of the window */
function nearSpot(yT) {
  if (HOME || !AUTO.words || S.home !== 'right') return null;
  var vw = VW(), vh = VH(), b = boxes(), W = d.documentElement.getBoundingClientRect().left + AUTO.words, H = planText ? tallNow(248) + 6 : planLen ? tallOf(268) : 200, best = null;
  function look(yy, top, bottom, up, flat) {
    if (top < 8 || bottom > vh - 8) return;
    var R = flat ? W - 220 : W, i; for (i = 0; i < b.length; i++) if (b[i].bottom > top && b[i].top < bottom && b[i].left < vw && b[i].right > R) R = b[i].right;
    var m = vw - R, cost = Math.abs(yy - yT) + (up || flat ? 24 : 0); if (m < (flat ? 440 : planText ? 236 : 258)) return;
    if (!best || cost < best.cost) best = { cost: cost, y: yy, x: R + (m >= 440 ? 28 : m >= 286 ? 16 : m >= 258 ? 8 : 5), m: m };
  }
  for (var yy = 84; yy <= vh - 108; yy += 12) { look(yy, yy - 22, yy + 104 + H, false); look(yy, yy - 16 - H, yy + 112, true); look(yy, yy - 16, yy + Math.max(112, H) + 4, false, true); }
  if (!best) return null;
  return { x: best.x, y: best.y, layout: best.m >= 440 ? 'side' : 'stack', cw: best.m >= 440 ? 300 : Math.min(300, Math.floor(best.m - (best.m >= 286 ? 24 : best.m >= 258 ? 16 : 11))) };
}
/* the other side of the text: on the project pages the space under the chapter list is empty. Used only when everything on the right would lie on words */
function farSpot(yT) {
  if (HOME || !AUTO.words0) return null;
  var vh = VH(), x0 = d.documentElement.getBoundingClientRect().left + AUTO.words0, best = null, cw, H, cx, yy, k, tall, cost;
  /* a hairline is not something to keep clear of */
  var b = boxes().filter(function (r) { return r.right - r.left > 3 && r.bottom - r.top > 3; });
  function clear(q) { for (var i = 0; i < b.length; i++) if (hit(q, b[i])) return false; return q.left >= 8 && q.top >= 8 && q.bottom <= vh - 8; }
  for (var c = 0; c < 3; c++) {
    cw = [300, 256, 244][c]; H = !planLen ? 150 : c ? 112 + (planMore ? planMore + 10 : 0) + Math.ceil(planLen * 7.7 / (cw - 34)) * 20 : tallOf(cw) - 16; tall = c === 1 ? 'stack' : 'side';
    for (var x = x0 - 104; x >= 12; x -= 20) for (yy = 84; yy <= vh - 108; yy += 12) {
      if (!clear(boxAt(x - 4, yy - 10, 96, 112))) continue;
      cost = Math.abs(yy - yT) + (x0 - 104 - x) * 0.5 + c * 20; if (best && cost >= best.cost) continue;
      if (c !== 1) { cx = x - cw - 8; if (cx < 8) continue; k = clear(boxAt(cx - 4, yy - 10, cw + 8, H + 2)) || clear(boxAt(cx - 4, yy + 94 - H, cw + 8, H + 4)); }
      else { cx = Math.max(8, x + 88 - cw); k = clear(boxAt(cx - 4, yy + 92, cw + 8, H + 8)) || clear(boxAt(cx - 4, yy - 12 - H, cw + 8, H + 8)); }
      if (k) best = { cost: cost, x: x, y: yy, layout: tall, cw: cw };
    }
  }
  return best;
}
/* proximity is context: the section on the reading line is what Curio talks about, and it floats beside it */
function placeNow() {
  var vh = VH(), mid = walking() ? ptr.fy : vh * 0.42, best = null, bestD = 1e9, headR = null;
  var tops = HOME ? [] : ORDER.map(function (k) { return (SEC[k].start || SEC[k].el).getBoundingClientRect().top; });
  ORDER.forEach(function (key, ki) {
    var r = boxRect(key); if (!r || (!r.width && !r.height)) return;
    if (!HOME) { var end = r.bottom; tops.forEach(function (y, j) { if (j !== ki && y > tops[ki] + 4 && y < end) end = y; }); if (end < r.bottom) r = { left: r.left, right: r.right, top: r.top, bottom: end, width: r.width, height: end - r.top }; }
    if (r.bottom < 60 || r.top > vh - 60) return;
    var dd = (r.top <= mid && r.bottom >= mid) ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
    if (key === S.ctx) dd -= 40;
    if (dd < bestD) { bestD = dd; best = key; headR = headRect(key) || r; }
  });
  if (bestD > 150) best = null;
  if (FOLLOW && S.open && S.ctx && best !== S.ctx) { var kr = boxRect(S.ctx); if (kr && kr.top < vh * 0.86 && kr.bottom > vh * 0.12) { best = S.ctx; headR = headRect(best) || kr; } }
  if (S.open && hlRange && S.hlSec && S.hlSec === S.ctx && best !== S.ctx && SEC[S.ctx]) { var pl = firstLine(hlRange); if (pl && pl.top > vh * 0.13 && pl.bottom < vh * 0.85) { best = S.ctx; headR = headRect(best) || headR; } }
  return { best: best, headR: headR };
}
/* Curio itself is moving the page (the visitor pressed OK on "take me there"): what is open stays open */
function led() { return jumping || Date.now() < ledUntil; }
/* the hello is never cut short by a scroll: it finishes, wherever the visitor has got to */
var helloUntil = 0;
/* the hello stays while it is being typed, and for the time it takes to read it, wherever the visitor scrolls */
function helloOn() { return S.topic === 'intro' && (S.phase === 'typing' || (S.open && Date.now() < helloUntil)); }
/* what follows the hello, at the place the visitor is now: the game line at the tree, the first question anywhere else */
function afterHello(c) {
  clearTimeout(T.tip);
  if (HOME && c === 'tree' && !treeSaid && SELF) {
    later('tip', function () {
      if (!S.open || S.topic !== 'intro' || S.ctx !== 'tree' || treeSaid || S.pinned) return;
      treeSaid = true; offered.tree = true; type(treeTip(), 'tip');
    }, Math.max(1200, helloUntil - Date.now()));
    return { ask: null, auto: true, nudge: false };
  }
  var st = SELF ? firstAsk(c) : null;
  if (!st || corner() || S.away) return { ask: null, auto: true, nudge: false };
  offered[c] = true;
  return { ask: st.ask, auto: false, nudge: true };
}
/* ---------- the label's question ----------
   A section can be several screens long, and Curio asks once per section. Further down, its label carries the question written for the paragraph
   the visitor has stopped at. Nothing opens by itself: they press it, or they do not. */
var spots = null, nearTag = '', nearLook = -1, hintFit = '';
/* find the words of every question once, a few at a time, so the page never stutters */
function prepSpots() {
  if (HOME || spots) return;
  spots = []; var todo = [];
  ORDER.forEach(function (k) { (MORE[k] || []).forEach(function (it, j) { if (it.mark && !it.open) todo.push({ item: it, key: k + ':' + j, sec: k, rg: null }); }); });
  (function next() { var x = todo.shift(); if (!x) return; try { x.rg = markFor(x.sec, x.item); } catch (e) { x.rg = null; } if (x.rg || x.item.show) spots.push(x); setTimeout(next, 40); })();
}
function nearAsk(ctx) {
  if (HOME || compact() || !spots || (ctx && S.declined[ctx])) return null;
  var vh = VH(), best = null, far = vh * 0.26;
  spots.forEach(function (x) {
    if (asked[x.key]) return;
    var l = x.rg ? firstLine(x.rg) : null;
    /* words in a tab that is open now */
    if (!l && x.item.show) { var tb = d.querySelector(x.item.show); if (tb && tb.getAttribute('aria-selected') === 'true') { x.rg = markFor(x.sec, x.item); l = x.rg ? firstLine(x.rg) : null; } }
    if (!l || l.top < 70 || l.bottom > vh - 60) return;
    var away = Math.abs(l.top - vh * 0.42); if (away < far) { far = away; best = { item: x.item, key: x.key, sec: x.sec, top: l.top }; }
  });
  return best;
}
function onWords(r) { var b = boxes(), sum = 0; for (var i = 0; i < b.length; i++) if (b[i].tx || b[i].tap) sum += over(r, b[i]); return sum > 30; }
function onLabel() { return S.hint && !S.open && !!S.near && S.hintText === S.near.item.q; }
/* would Curio speak up by itself at this place? */
var SELF = false;
function canOffer(c) { return SELF && !!c && ignored < 2 && !offered[c] && !nudged[c + ':x'] && !S.declined[c] && !!nextStep(c); }
/* a move the visitor asked for is quicker than one Curio makes by itself */
function syncNow(force) { hurry = true; var r = sync(force); hurry = false; return r; }
function sync(force) {
  if (drag || !mounted) return false;
  if (off()) { if (S.open || S.hint) set({ open: false, pinned: false, hint: false }); return false; }
  calibrate(); if (!aiming) boxesCache = null;
  var vh = VH(), walk = walking() && !force, pn = placeNow(), best = pn.best, headR = pn.headR; walkNow = walk;
  if (force && SEC[force]) { var fr = headRect(force); if (fr) { best = force; headR = fr; } }
  if (HOME && playing() && !compact() && !force && !walk) best = 'tree';
  var treeR = null;
  if (best === 'tree' && !FOLLOW) { treeR = treeRect(); if (!treeR || !treeR.height) { best = null; treeR = null; } }
  /* on a phone Curio may have moved the page itself, to show the words it is quoting: the place stays the one it was asked about */
  if (compact() && hold && S.open && !force) best = S.ctx;
  /* the visitor has moved on to another place: what was open belongs to the old one */
  if (S.open && !force && best !== S.ctx && !led() && !helloOn()) vanish('quick');
  var patch = { ctx: best };
  /* a mark made for an answer about the whole page (the email link) stays until it leaves the screen */
  if (hlRange && S.hlSec === '*') { var keepL = firstLine(hlRange); if (!keepL || keepL.bottom < 0 || keepL.top > vh) clearMark(); }
  else if (hlRange && S.hlSec !== best) clearMark();
  var first = hlRange ? firstLine(hlRange) : null;
  var yT = S.small ? vh : S.homeY;
  if (best && best !== 'tree' && best !== 'top') yT = first ? first.top - 30 : (!HOME && headR.top < 60 ? vh * 0.34 : headR.top - 10);
  else if (best === 'top' && first) yT = first.top - 30;
  var na = !S.open && !sel.on && !(best && canOffer(best)) ? nearAsk(best) : null; if (na) yT = na.top - 30;
  if (sel.on && !S.open) { var sr = w.getSelection(); sr = sr && sr.rangeCount ? lineRects(sr.getRangeAt(0))[0] : null; if (sr) yT = sr.top - 30; }
  if (walk) yT = ptr.fy - 44;
  else if (FOLLOW && !compact() && S.open && !first) yT = S.y;
  var side = S.home, t;
  if (compact()) { t = cornerSpot(); side = S.home; }
  else if (treeR) { t = placeTree(treeR); if (t.beside) side = 'right'; }
  else {
    var col = colRect();
    if (!FOLLOW && best && first && col) { var cx = (col.left + col.right) / 2; if (first.right <= cx) side = 'left'; else if (first.left >= cx) side = 'right'; }
    t = place(yT, side);
    if (t.layout === 'corner' && side !== S.home) { side = S.home; t = place(yT, side); }
  }
  /* nowhere clear to stand: the spot beside the words that covers least. Curio does not leave for lack of room */
  var away = false, tightSpot = false, cover = 0, ly;
  if (compact()) away = !!t.gone || (!HOME && covered());
  else if (HOME) { if (t.layout !== 'corner') { var cyy = clearY(t.x, t.y, t, side); if (cyy !== null) t.y = cyy; else { ly = leastY(t, side); t.y = ly.y; cover = ly.cover; tightSpot = true; } } }
  else if (walk) { var wy = t.layout !== 'corner' ? clearY(t.x, t.y, t, side) : t.y; if (wy === null) { wy = leastWalk(t.x, t.y);
      if (!HOME && coverOf(boxAt(t.x + 8, wy + 4, 72, 80)) > 0.5) { var os = side === 'right' ? 'left' : 'right', ot = place(yT, os), oy = ot.edge || ot.layout === 'corner' ? null : clearY(ot.x, ot.y, ot, os); if (oy !== null) { t = ot; side = os; wy = oy; } } }
    t.y = wy; }
  else {
    /* other pages: the margin beside the words being shown, else the page's usual margin, else the opposite one
       (a chapter rail may have taken one of them) */
    var tries = FOLLOW ? [S.home] : [side, S.home, S.home === 'right' ? 'left' : 'right'], os1 = FOLLOW && S.open ? ownSpot(yT) : null, found = !!os1, tried = {};
    if (os1) { side = S.home; t = os1; }
    for (var ti = 0; ti < tries.length && !found; ti++) {
      var s2 = tries[ti]; if (tried[s2]) continue; tried[s2] = true;
      var t2 = place(yT, s2); if (t2.layout === 'corner' || t2.edge) continue;
      var c2 = clearY(t2.x, t2.y, t2, s2); if (c2 === null) continue;
      side = s2; t = t2; t.y = c2; found = true;
    }
    var os2 = FOLLOW && S.open && !found ? ownSpot(yT, true) : null, ns = found || (os2 && os2.cover < 0.22) ? null : nearSpot(yT); if (ns) os2 = null;
    if (os2) { side = S.home; t = os2; cover = os2.cover; found = true; }
    if (ns) { side = 'right'; t = ns; }
    else if (!found) { side = S.home; t = place(yT, side); if (t.layout !== 'corner') { ly = leastY(t, side); t.y = ly.y; cover = ly.cover; tightSpot = true;
      var fs = (ly.cover > 0.004 || textUnder(boxAt(t.x + 10, t.y + 6, 68, 76)) > 60) ? farSpot(yT) : null; if (fs) { side = 'left'; t = fs; cover = 0; tightSpot = false; }
      /* nowhere clear at all: the narrower card, if that covers less */
      else if (ly.cover > 0.004 && t.cw > 244) { var t9 = { x: t.x, y: t.y, cw: 244, tight: true, edge: true, layout: t.layout }, l9 = leastY(t9, side); if (l9.cover < ly.cover) { t.cw = 244; t.y = l9.y; cover = l9.cover; } } } }
  }
  if (!HOME && (!ORDER.length || (!compact() && covered()))) away = true;
  patch.away = away; patch.edge = tightSpot; patch.cover = cover;
  if (away) { patch.open = false; patch.pinned = false; patch.hint = false; patch.nudge = false; patch.think = false; clearTimeout(T.hintIn); clearTimeout(T.fade); clearInterval(T.typing); if (S.phase === 'typing') patch.phase = 'ready'; }
  var crossing = side !== S.side && !reduce && t.layout !== 'corner' && S.layout !== 'corner' && S.open;
  patch.lift = t.lift || 0; patch.layout = t.layout; patch.beside = !!t.beside; patch.inward = !!t.inward; patch.side = side; patch.cw = t.cw || 300;
  if (walk) { fol.tx = t.x; fol.ty = t.y; fol.must = !free(boxAt(S.x - 2, S.y - 4, 92, 96)); patch.flying = false; patch.crossing = false; }
  else if (Math.abs(t.x - S.x) > 6 || Math.abs(t.y - S.y) > 6) {
    patch.x = t.x; patch.y = t.y; patch.flying = !reduce && !compact(); patch.fly = Math.round(Math.min(hurry ? 1000 : 1600, (hurry ? 420 : 620) + Math.sqrt((t.x - S.x) * (t.x - S.x) + (t.y - S.y) * (t.y - S.y)) * 1.15));
    if (crossing) { patch.crossing = true; hov.c = false; }
    later('land', function () { landAt = Date.now(); set({ flying: false, crossing: false }); }, patch.fly + 40);
  }
  /* the visitor scrolled on while the hello was still up: it comes along, and what follows it is about the new place */
  if (best !== S.ctx && S.open && !S.pinned && S.topic === 'intro' && S.phase === 'ready' && helloOn()) {
    if (S.ctx && S.ask) offered[S.ctx] = false;
    var ah = afterHello(best); patch.ask = ah.ask; patch.auto = ah.auto; patch.nudge = ah.nudge; fadeIn(STAY_HELLO);
  }
  if (best !== S.ctx && S.phase !== 'typing' && !jumping && !S.open) {
    var st = firstAsk(best);
    patch.ask = st ? st.ask : null;
    if (st) { patch.typed = ''; patch.note = ''; patch.topic = 'ask'; patch.phase = 'ready'; }
  }
  var moved = best !== S.ctx;
  set(patch);
  if (moved) { freshRows(); render(); }
  return !!patch.crossing;
}

/* ---------- pointing at the words an answer came from ---------- */
/* the words of an element as one string, with a note of where each letter lives. On other pages a line break or a new block counts as a space */
function flat(host) {
  var tw = d.createTreeWalker(host, NodeFilter.SHOW_TEXT | (HOME ? 0 : NodeFilter.SHOW_ELEMENT), null), n, str = '', map = [], lastSpace = true, prev = null, br = false, glued = false;
  while ((n = tw.nextNode())) {
    if (n.nodeType === 1) { if (n.tagName === 'BR') br = true; continue; }
    var v = n.nodeValue;
    if (!HOME && n.parentElement && n.parentElement.closest('[aria-hidden="true"]')) continue;
    if (!HOME && prev && !lastSpace && /\S/.test(v.charAt(0))) {
      var gap = br, a = n.parentElement, b = prev.parentElement;
      if (!gap && a !== b) {
        var e = a.contains(prev) ? b : a; gap = w.getComputedStyle(e).display !== 'inline';
        /* two labels set side by side with no space between them: this is not a sentence */
        if (!gap && /[A-Za-z0-9]$/.test(str) && /[A-Za-z0-9]/.test(v.charAt(0))) { gap = true; glued = true; }
      }
      if (gap) { str += ' '; map.push([n, 0]); lastSpace = true; }
    }
    for (var i = 0; i < v.length; i++) {
      var ch = v.charAt(i), sp = /\s/.test(ch);
      if (sp) { if (lastSpace) continue; str += ' '; map.push([n, i]); lastSpace = true; }
      else { str += ch; map.push([n, i]); lastSpace = false; }
    }
    if (/\S/.test(v)) { prev = n; br = false; }
  }
  return { str: str, map: map, glued: glued };
}
function findRange(host, needle) {
  if (!host || !needle) return null;
  var f = flat(host), at = f.str.indexOf(needle); if (at < 0) return null;
  var a = f.map[at], b = f.map[at + needle.length - 1], rg = d.createRange();
  rg.setStart(a[0], a[1]); rg.setEnd(b[0], Math.min(b[1] + 1, b[0].nodeValue.length)); return rg;
}
/* on the other pages a place runs from its heading to the next one: the smallest block in between that holds the words */
function findIn(sc, str) {
  var want = str.replace(/\s+/g, ' '), all = d.body.querySelectorAll(HEADSEL + ',p,li,td,th,figcaption,dt,dd,blockquote,a,b,strong,span,div'), hit = null, i, e;
  for (i = 0; i < all.length; i++) {
    e = all[i];
    if (e !== sc.el && !(sc.el.compareDocumentPosition(e) & 4)) continue;
    if (sc.next && (e === sc.next || (sc.next.compareDocumentPosition(e) & 4))) break;
    if (e.closest('#curio-root,script,style') || (sc.next && e.contains(sc.next)) || e.textContent.replace(/\s+/g, ' ').indexOf(want) < 0 || !e.getClientRects().length) continue;
    if (!hit || hit.contains(e)) { hit = e; continue; }
    /* a closed copy of the same words is not the one on the screen */
    var rg = findRange(hit, str); if (rg && rg.getClientRects().length) return rg; hit = e;
  }
  return hit ? findRange(hit, str) : null;
}
/* the words may be in a tab that is not open */
function unfold(it) { var b = it.show ? d.querySelector(it.show) : null; if (b) b.click(); boxesCache = null; }
function markFor(sec, st) {
  if (!HOME) return st.mark && SEC[sec] ? findIn(SEC[sec], st.mark) || findIn({ el: SEC[ORDER[0]].el, next: null }, st.mark) || findIn({ el: d.body.firstElementChild, next: null }, st.mark) : null;
  var host = boxEl(sec); if (!host) return null;
  if (st.link) {
    var as = host.querySelectorAll('a');
    for (var i = 0; i < as.length; i++) if (as[i].textContent.replace(/\s+/g, ' ').trim().indexOf(st.link) === 0) { var rg = d.createRange(); rg.selectNodeContents(as[i]); return rg; }
    return null;
  }
  return st.mark ? findRange(host, st.mark) : null;
}
function lineRects(range) {
  var lines = [], rs = range.getClientRects();
  for (var i = 0; i < rs.length; i++) {
    var r = rs[i]; if (r.width < 2) continue;
    var mid = (r.top + r.bottom) / 2, line = null;
    for (var j = 0; j < lines.length; j++) if (mid > lines[j].top && mid < lines[j].bottom) { line = lines[j]; break; }
    if (line) { line.right = Math.max(line.right, r.right); line.left = Math.min(line.left, r.left); line.top = Math.min(line.top, r.top); line.bottom = Math.max(line.bottom, r.bottom); }
    else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
  }
  lines.sort(function (a, b) { return a.top - b.top; });
  return lines;
}
function firstLine(range) { var l = lineRects(range); return l.length ? l[0] : null; }
var nativeHL = !!(w.CSS && CSS.highlights && w.Highlight);
function setMark(range, sec, more, soft) {
  if (w.CSS && CSS.highlights) CSS.highlights.delete('curio-part');
  hlRange = range; hlMore = more || []; S.hlSec = sec;
  if (nativeHL) { try { var hh = new Highlight(range); hlMore.forEach(function (r) { hh.add(r); }); CSS.highlights.set(soft ? 'curio-part' : 'curio', hh); if (soft) CSS.highlights.delete('curio'); } catch (e) { nativeHL = false; } }
  drawMark();
}
function clearMark() {
  hlRange = null; hlMore = []; S.hlSec = null;
  if (w.CSS && CSS.highlights) { try { CSS.highlights.delete('curio'); CSS.highlights.delete('curio-part'); } catch (e) {} }
  hlLayer.textContent = '';
}
/* browsers without text highlighting get tinted boxes that follow the words as the page scrolls */
function drawMark() {
  if (nativeHL || !hlRange) { hlLayer.textContent = ''; return; }
  var ls = lineRects(hlRange); hlMore.forEach(function (r) { ls = ls.concat(lineRects(r)); }); hlLayer.textContent = '';
  ls.forEach(function (r) { var b = el('div', 'curio-hl'); b.style.left = px(r.left - 3, 'x'); b.style.top = px(r.top, 'y'); b.style.width = ((r.right - r.left + 6) / cal.k) + 'px'; b.style.height = ((r.bottom - r.top) / cal.k) + 'px'; hlLayer.appendChild(b); });
}

/* ---------- speaking ---------- */
function showHint(text, stay) {
  clearTimeout(T.hint);
  if (S.open || S.small || S.away || drag || off()) return;
  set({ hint: true, hintText: text || 'Ask me' });
  /* the plain label stays for as long as Curio rests there; the hello, and any label on a phone, goes by itself */
  /* never on the words, never cut off by the window: beside Curio, else below, above, or on the other side */
  if (FOLLOW && !HOME && !compact() && stay && S.near && (S.near.key === 'walk' || S.near.key === 'tip')) {
    var ws = [null, 'bottom', 'top', 'bottoml', 'topl', 'left', 'right'], bw = null, bc = 1e9; boxesCache = null;
    for (var wj = 0; wj < ws.length && bc > 0; wj++) { S.hintPos = ws[wj]; render(); var q1 = hintEl.getBoundingClientRect(); if (q1.left < 4 || q1.right > VW() - 4 || q1.top < 4 || q1.bottom > VH() - 4 || onWords(q1)) continue; var cv1 = coverOf(q1); if (cv1 < bc - 0.02) { bc = cv1; bw = ws[wj]; } }
    if (bc > 0.26) { S.near = null; S.hintPos = null; set({ hint: false }); return; }
    S.hintPos = bw; render(); return;
  }
  if (!HOME && !compact() && (stay || !text)) {
    var ways = [null, 'bottom', 'top', 'left', 'right'], sat = false;
    for (var wi = 0; wi < ways.length && !sat; wi++) { S.hintPos = ways[wi]; render(); var hr = hintEl.getBoundingClientRect(); sat = hr.left >= 4 && hr.right <= VW() - 4 && hr.top >= 4 && hr.bottom <= VH() - 4 && !onWords(hr); }
    if (!sat) { S.hintPos = null; if (stay) { S.near = null; showHint(); return; } render(); }
    if (stay) return;
  }
  if (text || compact()) later('hint', function () { set({ hint: false }); }, 5200);
}
/* after most answers Curio asks nothing. It does when the text was cut short, or when the next part grows out of this one, and never twice in a row */
var follow = null, passed = '';
function joined(sec, st) { var n = nextStep(sec); return n && (n.ask === 'Should I go on?' || (n.joins && !st.joins)) ? n : null; }
function type(text, topic, note) {
  curIt = nextIt; nextIt = null;
  var fo = follow; follow = null;
  clearInterval(T.typing); clearTimeout(T.askT); clearTimeout(T.fade); stopSmoke();
  var auto = topic === 'intro' || topic === 'tip';
  clearTimeout(T.hint); clearTimeout(T.hintIn);
  S.think = false; if (!auto) S.nudge = false;
  function done() {
    later('askT', function () {
      var c = S.ctx, st = topic === 'intro' ? null : (fo && c && S.keepCtx === c && !S.declined[c] ? fo : null);
      /* the hello leads into Curio's first question. The tree line says one thing */
      if (topic === 'intro') {
        fadeIn(FOLLOW && !compact() ? 3600 : STAY_HELLO); helloUntil = Date.now() + (FOLLOW && !compact() ? 3400 : READ_HELLO);
        var ah = afterHello(c); freshRows();
        ah.phase = 'ready'; ah.note = ''; set(ah); return;
      }
      freshRows(); readUntil = Date.now() + Math.max(1500, text.length * 45);
      set({ phase: 'ready', ask: st ? st.ask : null, note: note || '' });
      fadeIn(topic === 'tip' ? STAY_TIP : STAY_ANSWER);
    }, reduce ? 0 : (topic === 'intro' ? 1100 : 500));
  }
  srSpan.textContent = text + (note ? ' ' + note : '');
  if (reduce) { set({ open: true, small: false, auto: auto, hint: false, topic: topic, typed: text, full: text, ask: null, note: '', phase: 'typing', keepCtx: S.ctx }); done(); return; }
  set({ open: true, small: false, auto: auto, hint: false, topic: topic, typed: '', full: text, ask: null, note: '', phase: 'typing', keepCtx: S.ctx });
  var i = 0, by = text.length > 150 ? 4 : 2, rest = 0;
  var every = auto ? 44 : 34, tick = Date.now();
  T.typing = setInterval(function () {
    /* a busy or sleeping browser skips beats: catch up, do not crawl */
    var gone = Date.now() - tick; tick = Date.now(); if (gone > every * 4) { rest = 0; i += by * Math.floor(gone / every); }
    if (rest > 0) { rest -= 1; return; }
    var said = text.slice(i, i + by + 1); i += by;
    if (/[.?!]\s/.test(said)) rest = 8; else if (/[,:;]\s/.test(said)) rest = 3;
    if (i >= text.length) { clearInterval(T.typing); set({ typed: text }); done(); }
    else set({ typed: text.slice(0, i) });
  }, auto ? 44 : 34);
}
/* ---------- showing the way ----------
   The visitor has asked. If the words that answer are not in front of them, Curio takes the page there, slowly enough to follow, and speaks on arrival.
   The moment they scroll themselves, the page is theirs again. */
var glideId = 0, glideStop = null;
function glide(rect, want, cb) {
  if (glideStop) glideStop();
  var id = ++glideId, r0 = rect(); if (!r0) { cb(false, 0); return; }
  var far = Math.abs(r0.top - want), ms = reduce ? 1 : Math.min(2100, 640 + far * 0.4), t0 = 0, p0 = 0, run = 0, born = Date.now(), over = false;
  if (far < 6) { cb(true, 0); return; }
  ledUntil = born + ms + 1400;
  function take(e) { if (e.type === 'wheel' && (Date.now() - born < 160 || Math.abs(e.deltaY) < 4)) return; if (e.target && e.target.closest && e.target.closest('#curio-root')) return; if (e.type === 'keydown' && !/^(Arrow|Page|Home|End| )/.test(e.key)) return; done(false); }
  var evs = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
  evs.forEach(function (n) { d.addEventListener(n, take, { capture: true, passive: true }); });
  function quit() { over = true; glideStop = null; evs.forEach(function (n) { d.removeEventListener(n, take, { capture: true }); }); }
  function done(there) { if (over) return; quit(); if (!there) ledUntil = Date.now() + 300; cb(there, far); }
  glideStop = quit;
  w.requestAnimationFrame(function step(ts) {
    if (over || id !== glideId) return;
    if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / ms), p = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2, r = rect(); if (!r) { done(false); return; }
    /* measured again on every frame, because pictures arriving on the way move the words */
    var by = (r.top - want) * (k >= 1 ? 1 : (p - p0) / (1 - p0)); p0 = p; run += Math.abs(by);
    if (run < far * 2 + 3000) w.scrollBy({ top: by, behavior: 'instant' });
    if (k < 1) w.requestAnimationFrame(step); else done(true);
  });
}
/* how much text the card would cover if the page stood `by` pixels further down */
function roomAt(all, by, top) {
  var vh = VH(), keep = hlRange, c, yT = top - by - 30; hlRange = null;
  boxesCache = []; all.forEach(function (r) { var k = r.fx ? 0 : by, t = r.top - k, b = r.bottom - k; if (b > -40 && t < vh + 40) boxesCache.push({ left: r.left, right: r.right, top: t, bottom: b, fx: r.fx, tx: r.tx, tap: r.tap }); });
  var t = place(yT, S.home);
  if ((FOLLOW && ownSpot(yT)) || t.layout === 'corner' || (!t.edge && clearY(t.x, t.y, t, S.home) !== null) || nearSpot(yT)) c = 0;
  else if (FOLLOW) { var lo = ownSpot(yT, true); c = lo ? lo.cover : farSpot(yT) ? 0.05 : 1; }
  else { c = leastY(t, S.home).cover; if (c > 0.004 && farSpot(yT)) c = 0; }
  boxesCache = null; hlRange = keep; return c;
}
/* to the words of an answer, if they are not already comfortably in view */
function lead(range, cb) {
  var vh = VH(), cmp = compact(), l = range ? lineRects(range) : [], a = l[0], z = l[l.length - 1];
  goBack = null;
  var want = vh * (cmp ? 0.16 : 0.34), easy = a && a.top >= (cmp ? 70 : 90) && z.bottom <= vh * (cmp ? 0.42 : 0.74);
  if (a && !HOME && !cmp && !reduce && planLen) {
    calibrate(); var all = scan(true), by = easy ? 0 : a.top - want, top = w.scrollY, end = d.documentElement.scrollHeight, low = roomAt(all, by, a.top);
    if (low > 0.01) for (var i = 1; i <= 12; i++) {
      var tryBy = by + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 40, at = a.top - tryBy;
      if (at < 90 || at > vh * 0.64 || top + tryBy < 0 || top + tryBy + vh > end) continue;
      var c = roomAt(all, tryBy, a.top); if (c < low - 0.004) { low = c; easy = false; want = a.top - tryBy; } if (low <= 0.004) break;
    }
  }
  if (!a || easy) { cb(true); return; }
  var from = S.ctx && SEC[S.ctx] ? SEC[S.ctx].el : null, was = from ? from.getBoundingClientRect().top : 0; hold = cmp;
  glide(function () { return firstLine(range); }, want, function (there, far) {
    /* a long way: the visitor can go back to where they were */
    if (there && from && far > vh * 1.2) goBack = { el: from, top: was };
    if (!there) hold = false;
    cb(there);
  });
}
/* the part of the page these words are in */
function secOf(range) {
  var n = range.startContainer, k = null;
  ORDER.forEach(function (key) { var e = SEC[key].el; if (e === n || e.contains(n) || (e.compareDocumentPosition(n) & 4)) k = key; });
  return k;
}
/* the question the visitor picked stays on the card while Curio goes to find it */
function going(text) { clearTimeout(T.fade); clearInterval(T.typing); clearTimeout(T.askT); stopSmoke(); set({ open: true, small: false, pinned: true, auto: false, nudge: false, hint: false, ask: null, note: '', typed: text, topic: 'going', phase: 'ready', think: true }); }
/* there: stand beside the words, then speak */
function arrive(sec, there, say) {
  var over = syncNow(there ? sec : null);
  if (reduce) { say(); return; }
  var led2 = HOME && sec && S.ctx === sec && scanPart(sec, null);
  later('say', say, Math.max(led2 ? 900 : 0, over ? S.fly + 80 : S.flying ? Math.min(760, S.fly * 0.8) : 160));
}
/* things Curio does for the visitor when they press OK */
function act(st, immediate) {
  var a;
  if (st.go) { if (!immediate) later('go', function () { leaving(); w.location.href = st.go; }, reduce ? 300 : 1500); return; }
  if (!immediate) return;
  if (st.act === 'resume') { a = d.querySelector('#rf2 a[href$=".pdf"]'); if (a) w.open(a.href, '_blank', 'noopener'); }
  else if (st.act === 'essay') { a = d.querySelector('#writing a.blog-card'); if (a) w.open(a.href, '_blank', 'noopener'); }
  else if (st.act === 'film') { later('act', function () { var b = d.querySelector('.lh-band .ex-btn'); if (b) b.click(); clearTimeout(T.fade); set({ open: false, pinned: false }); }, reduce ? 200 : 1300); }
  else if (st.act === 'episode') { later('act', function () { var b = d.querySelector('#curiocast .cc-play'); if (b) b.click(); }, reduce ? 200 : 900); }
}
function run(sec, st, prefix) {
  clearTimeout(T.okT);
  offered[sec] = true; st.had = true; hear(labelOf(st)); lastAsked = { sec: sec, i: -1, tab: tabOf(st) };
  var prog = {}; for (var key in S.prog) prog[key] = S.prog[key]; prog[sec] = (prog[sec] || 0) + 1;
  unfold(st); var range = markFor(sec, st), text = st.say, more = null;
  if (st.dyn) { var dr = typeof st.dyn === 'function' ? st.dyn() : DYN[st.dyn](); text = dr.say; range = dr.range || null; more = dr.more || null; }
  if (st.contact) {
    var as = d.querySelectorAll('#rf2 .rf2-t a');
    if (as.length >= 2) { text = 'Email ' + as[0].textContent.trim() + ', or call ' + as[1].textContent.trim() + '.'; range = d.createRange(); range.setStartBefore(as[0]); range.setEndAfter(as[1]); }
  }
  var note = st.from ? 'From the ' + st.from + '.' : '';
  function say() { follow = joined(sec, st); nextIt = st; type((prefix || '') + text, st.exp ? 'exp' : 'answer', note); act(st, false); }
  clearTimeout(T.say);
  act(st, true);
  var at = range && !HOME ? secOf(range) || sec : sec; offered[at] = true;
  if (range) setMark(range, at, more); else clearMark();
  hold = false;
  planLen = text && text.length > 60 ? text.length : 0; planText = st.exp ? '' : text || ''; planIt = st; planMore = joined(sec, st) ? 60 : ahead(sec) && !st.go ? 46 : 0;
  set({ prog: prog, pinned: true, think: !reduce });
  lead(st.scrollTo ? null : range, function (there) { arrive(at, there, say); });
  if (st.scrollTo && SEC[st.scrollTo]) { ledUntil = Date.now() + 3500; offered[st.scrollTo] = true; var t = secEl(st.scrollTo); if (t && HOME && st.scrollTo !== 'work') glide(function () { return t.getBoundingClientRect(); }, Math.min(130, VH() * 0.14), function () {}); else if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: HOME ? 'center' : 'start' }); lastAsked.to = st.scrollTo; }
}
/* OK: a short thought first, then the answer */
function ok() {
  if (S.think) return;
  engaged(); clearTimeout(T.fade); S.nudge = false;
  var sec = S.ctx, st = sec ? nextStep(sec) : null; if (!st) return;
  if (reduce) { run(sec, st, ''); return; }
  set({ think: true, pinned: true });
  later('okT', function () { run(sec, st, ''); }, human(600));
}
function notNow() {
  var sec = S.ctx, dec = {}; for (var key in S.declined) dec[key] = S.declined[key]; if (sec) dec[sec] = true;
  vanish('slow'); set({ declined: dec, ask: null });
}
/* a question asked from anywhere: go to the place on the page that answers it, then answer */
function jump(sec, prefix, label) {
  var host = secEl(sec);
  var dec = {}; for (var k1 in S.declined) dec[k1] = S.declined[k1]; dec[sec] = false;
  var prog = {}; for (var k2 in S.prog) prog[k2] = S.prog[k2]; 
  hold = false; jumping = true; goBack = null;
  set({ declined: dec, prog: prog }); going(label || (SEC[sec] ? SEC[sec].title || '' : ''));
  if (!host) { jumping = false; return; }
  function spot() { var vh = VH(), r = host.getBoundingClientRect(); return HOME ? Math.max(70, (vh - r.height) / 2) : vh * 0.3; }
  later('jump', function () {
    glide(function () { return host.getBoundingClientRect(); }, spot(), function (there) {
      jumping = false;
      if (!there) { vanish('soft'); return; }
      syncNow(sec); var st = (STEPS[sec] || [])[0]; if (st) run(sec, st, prefix);
    });
  }, reduce ? 0 : human(420));
}
function browse() {
  clearMark(); vanish('slow');
  set({ small: true, ask: null }, function () { sync(); });
}
/* Curio opens with its one question for this place. One question and OK, never a pile of options */
function nudge(st) {
  clearTimeout(T.hint); clearTimeout(T.hintIn); freshRows(); stopSmoke();
  set({ open: true, pinned: false, small: false, auto: false, hint: false, think: false, phase: 'ready', ask: st.ask, typed: '', note: '', topic: 'ask', nudge: true }, function () { sync(); });
  readUntil = Date.now() + 1500; fadeIn(STAY_ASK);
}
/* let what is open dissolve after a while. Never under the visitor's pointer or keyboard, and never mid-sentence */
function fadeIn(ms) {
  later('fade', function gone() {
    if (!S.open) return;
    if (hov.k || hov.c || drag || S.think || S.phase === 'typing' || jumping || card.querySelector(':focus-visible')) { later('fade', gone, 4000); return; }
    vanish('slow');
  }, ms);
}
/* ---------- the glare ----------
   While Curio thinks, one soft side glare passes over the part of the page it is about to speak about, and only over that part: "I am reading this".
   Once per place, never again. It ends at Curio's side. */
function scanArea(key) {
  var rs = [], st = nextStep(key), h = headRect(key), rg = null, i;
  if (HOME && key !== 'top') { var b = key === 'tree' ? treeRect() : boxRect(key); if (b) rs.push(b); }
  else {
    /* only the words themselves, if they are on screen, and their heading when it is right above them */
    try { if (st && typeof st.dyn === 'function') { var dr = st.dyn(); rg = dr.range; (dr.more || []).forEach(function (r) { rs.push(r.getBoundingClientRect()); }); } else if (st && st.mark) rg = markFor(key, st); } catch (e) { rg = null; }
    if (rg) { var ls = rg.getClientRects(); for (i = 0; i < ls.length; i++) if (ls[i].width > 1) rs.push(ls[i]); }
    rs = rs.filter(function (r) { return r.bottom > 20 && r.top < VH() - 20; });
    if (!rs.length) return null;
    var wt = Math.min.apply(null, rs.map(function (r) { return r.top; }));
    if (h && h.bottom > 0 && wt - h.bottom > -4 && wt - h.bottom < 200) rs.push(h);
  }
  if (!rs.length) return null;
  var a = { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 };
  rs.forEach(function (r) { a.left = Math.min(a.left, r.left); a.top = Math.min(a.top, r.top); a.right = Math.max(a.right, r.right); a.bottom = Math.max(a.bottom, r.bottom); });
  var pad = 22; a.left = Math.max(0, a.left - pad); a.right = Math.min(VW(), a.right + pad); a.top = Math.max(0, a.top - pad); a.bottom = Math.min(VH(), a.bottom + pad, a.top + 460);
  return (a.right - a.left > 60 && a.bottom - a.top > 40) ? a : null;
}
function scanOn(key, given) {
  scanOff(); if (reduce) return;
  var a = given || scanArea(key); if (!a) return;
  var box = el('div', 'curio-scan'), beam = el('i'), wd = a.right - a.left; box.setAttribute('aria-hidden', 'true'); box.appendChild(beam);
  box.style.left = px(a.left, 'x'); box.style.top = px(a.top, 'y'); box.style.width = (wd / cal.k) + 'px'; box.style.height = ((a.bottom - a.top) / cal.k) + 'px';
  if (S.x + 44 < (a.left + a.right) / 2) box.className += ' curio-scan-left';
  root.insertBefore(box, root.firstChild); glare = box;
  setTimeout(function () { if (glare === box) glare = null; box.remove(); }, 2300);
}
var scanned = {}, scanAt = 0;
/* the first time at a part of the page: the glare over it. true when it runs */
function scanPart(key, b, area) {
  if (!key || scanned[key] || reduce || compact() || Date.now() - scanAt < 3200) return false;
  var a = area || (HOME ? scanArea(key) : null), r, h;
  if (!a && b) { r = b.getBoundingClientRect(); h = SEC[key] ? headRect(key) : null; a = { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; if (h && h.height && h.bottom <= r.top + 4 && r.top - h.bottom < 200) { a.top = h.top; a.left = Math.min(a.left, h.left); a.right = Math.max(a.right, h.right); } a.left = Math.max(0, a.left - 22); a.right = Math.min(VW(), a.right + 22); a.top = Math.max(50, a.top - 22); a.bottom = Math.min(VH(), a.bottom + 22, a.top + 460); }
  if (!a || a.right - a.left < 60 || a.bottom - a.top < 40) return false;
  scanned[key] = true; scanAt = Date.now(); scanOn(key, a); return true;
}
function scanOff() { if (!glare) return; var b = glare; glare = null; b.style.opacity = '0'; setTimeout(function () { b.remove(); }, 260); }
/* the visitor moved while Curio was thinking: drop it quietly */
function unthink() { scanOff(); set({ think: false }); }

/* ---------- leaving ----------
   The card is not switched off. A still copy of it softens, lifts a little and thins out, and a few fine grains rise off it.
   The real card is already closed underneath, so nothing waits for this. */
var ghost = null, smokeId = 0;
function stopSmoke() { smokeId += 1; if (ghost) { ghost.remove(); ghost = null; } }
function ghostOf(r) {
  var g = el('div', 'curio-ghost'); g.setAttribute('aria-hidden', 'true'); g.setAttribute('inert', '');
  g.style.left = px(r.left, 'x'); g.style.top = px(r.top, 'y'); g.style.width = (r.width / cal.k) + 'px'; g.style.height = (r.height / cal.k) + 'px';
  var gl = card.querySelector('.curio-glow').cloneNode(false), sh = el('div', 'curio-ghost-sh'), pn = panel.cloneNode(true);
  var sr = pn.querySelector('.curio-sr'); if (sr) sr.remove();
  g.appendChild(gl); g.appendChild(sh); g.appendChild(pn); root.appendChild(g);
  var sc = pn.querySelector('.curio-scroll'); if (sc) sc.scrollTop = scrollEl.scrollTop;
  return { box: g, glow: gl, shade: sh, panel: pn };
}
function smoke(how) {
  var r = card.getBoundingClientRect(); if (reduce || !r.width || r.height < 20) return;
  stopSmoke(); var id = smokeId, g = ghostOf(r), slow = how === 'slow', OUT = slow ? 2200 : 450; ghost = g.box;
  function clear() { if (id === smokeId) stopSmoke(); else g.box.remove(); }
  g.box.style.transition = slow ? 'opacity ' + OUT + 'ms cubic-bezier(.45,0,.55,1), filter ' + OUT + 'ms ease-in, transform ' + OUT + 'ms ease-in-out' : 'opacity ' + OUT + 'ms ease';
  void g.box.offsetWidth; g.box.style.opacity = '0'; if (slow) { g.box.style.filter = 'blur(7px)'; g.box.style.transform = 'translateY(-10px)'; }
  setTimeout(clear, OUT + 40);
  if (!slow) return;
  var PX = 40, UP = 90, cw = r.width + PX * 2, chh = r.height + UP + 20, dpr = Math.min(2, w.devicePixelRatio || 1), cv = d.createElement('canvas'), cx = cv.getContext('2d'), grains = [], i, t1 = 0, END = 3000;
  cv.className = 'curio-smoke'; cv.setAttribute('aria-hidden', 'true'); cv.width = Math.round(cw * dpr); cv.height = Math.round(chh * dpr);
  cv.style.left = px(r.left - PX, 'x'); cv.style.top = px(r.top - UP, 'y'); cv.style.width = (cw / cal.k) + 'px'; cv.style.height = (chh / cal.k) + 'px';
  var TONE = ['196,170,160', '176,164,200', '150,186,174', '204,184,130', '160,160,152', '160,160,152'], N = Math.min(150, Math.round(r.width * r.height / 330));
  for (i = 0; i < N; i++) grains.push({ x: Math.random() * r.width, y: r.height * (0.08 + Math.random() * 0.9), t: 250 + Math.random() * 1250, l: 1100 + Math.random() * 500, s: 1 + Math.random() * 0.9, c: TONE[(Math.random() * TONE.length) | 0], w: Math.random() * 6.28, d: 0.6 + Math.random() * 0.8 });
  root.appendChild(cv);
  w.requestAnimationFrame(function step(ts) {
    if (!t1) t1 = ts; var e = ts - t1, o, q, up;
    if (id !== smokeId || e >= END) { cv.remove(); return; }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, cw, chh);
    for (i = 0; i < grains.length; i++) {
      o = grains[i]; q = (e - o.t) / o.l; if (q <= 0 || q >= 1) continue;
      up = q * (2 - q); cx.globalAlpha = 0.55 * Math.sin(Math.PI * Math.min(1, q * 1.1 + 0.05)); cx.fillStyle = 'rgb(' + o.c + ')';
      cx.fillRect(PX + o.x + Math.sin(o.w + q * 3) * 6 * up, UP + o.y - 46 * up * o.d, o.s, o.s);
    }
    w.requestAnimationFrame(step);
  });
}
/* close what is open. slow: it softens and lifts away. quick and soft: a short plain fade, because the visitor is already moving */
function vanish(how) {
  tour = false;
  ptRows = null;
  ['typing'].forEach(function (k) { clearInterval(T[k]); });
  ['askT', 'fade', 'say', 'okT', 'hint', 'hintIn'].forEach(function (k) { clearTimeout(T[k]); });
  if (!S.open) return;
  if (glideStop) glideStop(); jumping = false; clearTimeout(T.jump); goBack = null; overFor = 0;
  lastEnd = Date.now(); lastSlow = how === 'slow' && !reduce;
  if (!S.away && !S.crossing) smoke(how);
  hold = false;
  var patch = { open: false, pinned: false, nudge: false, think: false, auto: false };
  if (S.phase === 'typing') { patch.phase = 'ready'; patch.typed = S.full; }
  planLen = 0; planText = ''; hov.c = false; set(patch);
  if (how === 'slow' && compact()) later('hintIn', function () { showHint(); }, reduce ? 0 : 2300);
}
/* the visitor touched Curio: it may speak up by itself again */
function engaged() { ignored = 0; }
/* nothing else is offered until the visitor hovers or presses Curio */
function openCard(pin) {
  engaged(); turned = 0; twoFrom = 1e9; twoTried = ''; clearTimeout(T.hint); clearTimeout(T.hintIn); clearTimeout(T.scroll); clearTimeout(T.fade); stopSmoke(); S.think = false;
  if (!S.open) { if (FOLLOW && hlRange) clearMark(); syncNow(); }
  if (S.ctx) offered[S.ctx] = true;
  if (S.phase === 'typing') { set({ open: true, pinned: pin || S.pinned, small: false, hint: false }); return; }
  freshRows();
  var st = firstAsk(S.ctx), keep = S.topic === 'tip' && !!S.typed && S.keepCtx === S.ctx;
  set({ open: true, pinned: pin || S.pinned, small: false, auto: false, nudge: false, hint: false, phase: 'ready', ask: st ? st.ask : null,
    typed: keep ? S.typed : (st ? '' : curHead), note: keep ? S.note : '', topic: keep ? S.topic : (st ? 'ask' : 'prompt') }, function () { syncNow(); });
  fadeIn(STAY_ANSWER);
}
/* leave this section's question for later and show the general options */
function somethingElse() { ptRows = null; engaged(); turned = 0; twoFrom = 1e9; twoTried = ''; passed = S.ask || ''; clearMark(); freshRows(); fadeIn(STAY_ANSWER); set({ nudge: false, ask: null, typed: curHead, note: '', topic: 'prompt', phase: 'ready', pinned: true, auto: false }); }
function closeCard() {
  /* closed at the end of the page: it does not come back by itself there */
  if (atEnd()) wayShown = true;
  if (S.nudge) ignored += 1;
  /* closed by the visitor: Curio does not open by itself again at this place. Twice in a row: not anywhere, until they touch it */
  if (S.ctx) nudged[S.ctx + ':x'] = true;
  vanish('slow');
}
function toggle() {
  var wasNudge = S.nudge; engaged();
  if (sel.on && !S.open) { selAsk(); return; }
  if (onLabel() && S.near.key === 'tip') { tipEnd = 0; S.near = null; set({ hint: false }); openCard(true); return; }
  if (onLabel() && S.near.key === 'walk') { var go2 = S.near.fn; S.near = null; onNow.b = null; set({ hint: false, think: false }); go2(); return; }
  if (onLabel()) { var pick = S.near; S.near = null; set({ hint: false }); askMore(S.ctx, pick); return; }
  if (wasNudge && S.open) { S.nudge = false; set({ pinned: true }); return; }
  if (S.open && S.auto && S.phase !== 'typing') { openCard(true); return; }
  if (S.open && S.pinned) { closeCard(); return; }
  if (S.open) { set({ pinned: true }); return; }
  openCard(true);
}
function hoverIn(which, e) {
  if (e && e.pointerType && e.pointerType !== 'mouse') return;
  hov[which] = true; clearTimeout(T.leave);
  if (S.open || drag || corner() || onLabel() || sel.on) return;
  later('enter', function () { if ((hov.k || hov.c) && !S.open && !drag && !onLabel()) openCard(false); }, 350);
}
function hoverOut(which, e) {
  if (e && e.pointerType && e.pointerType !== 'mouse') return;
  hov[which] = false; clearTimeout(T.enter);
  later('leave', function () { if (!hov.k && !hov.c && S.open && !S.pinned && !S.nudge && S.phase !== 'typing') vanish('soft'); }, 650);
}

/* ---------- drawing the state ---------- */
/* answers that read the page as it is now, so they stay right when the lists change */
function tx(e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }
function birdCount() { var n = d.querySelector('.hv-art .tree-n'), b = d.querySelector('.hv-art .tree-best'); return { n: n ? parseInt(n.textContent, 10) || 0 : 0, best: b ? parseInt(b.textContent, 10) || 0 : 0 }; }
function birdWord(n) { return n + (n === 1 ? ' bird' : ' birds'); }
var DYN = {
  tree: function () {
    var c = birdCount();
    return { say: 'It is Amrit\u2019s own ink drawing. ' + (c.n ? 'You have set ' + birdWord(c.n) + ' free so far.' : (coarse ? 'Tap' : 'Click') + ' it and birds fly out.') };
  },
  birds: function () {
    var c = birdCount();
    if (!c.n) return { say: 'None yet. ' + (coarse ? 'Tap' : 'Click') + ' the tree and see.' };
    return { say: birdWord(c.n).replace(/^./, function (x) { return x.toUpperCase(); }) + ' so far.' + (c.best > c.n ? ' Your high score is ' + c.best + '.' : '') };
  },
  essay: function () {
    var c = d.querySelector('#writing a.blog-card'); if (!c) return { say: 'The essays are listed lower on this page.' };
    var t = c.querySelector('.blog-t'), m = c.querySelector('.blog-meta'), rg = null;
    if (t && S.ctx === 'essays') { rg = d.createRange(); rg.selectNodeContents(t); }
    return { say: 'The newest one here is \u201c' + tx(t) + (/[.?!]$/.test(tx(t)) ? '\u201d ' : '\u201d. ') + tx(m) + '.', range: rg };
  },
  episodes: function () {
    var eps = d.querySelectorAll('#curiocast .cc-ep .cc-tx'), parts = [];
    for (var i = 0; i < eps.length; i++) { var b = eps[i].querySelector('b'), sp = eps[i].querySelector('span'); if (b) parts.push('\u201c' + tx(b) + '\u201d' + (sp ? ' (' + tx(sp) + ')' : '')); }
    if (!parts.length) return { say: 'The episodes are listed right here.' };
    var last = parts.pop();
    return { say: 'These are here: ' + (parts.length ? parts.join(', ') + ' and ' : '') + last + '.' };
  },
  elsewhere: function () {
    var as = d.querySelectorAll('#rf2 .rf2-l a[target="_blank"]'), names = [], first = null, lastA = null;
    for (var i = 0; i < as.length; i++) { if (/\.pdf$/i.test(as[i].getAttribute('href') || '')) continue; names.push(tx(as[i])); if (!first) first = as[i]; lastA = as[i]; }
    if (!names.length) return { say: 'The links are at the bottom of this page.' };
    var rg = d.createRange(); rg.setStartBefore(first); rg.setEndAfter(lastA);
    var end = names.pop();
    return { say: 'On ' + (names.length ? names.join(', ') + ' and ' : '') + end + '. The links are right here.', range: rg };
  }
};
function shortOf(t, n) { t = t.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '\u2026' : t; }
function words(e) { return flat(e).str.trim(); }
/* a paragraph cut into its sentences, each kept exactly as written */
function sentences(t) {
  var out = [], i = 0, re = /[.!?]["\u201d\u2019)]?\s+(?=[A-Z\u201c"(0-9])/g, m;
  while (i < t.length) {
    re.lastIndex = i; var end = t.length;
    while ((m = re.exec(t))) {
      /* not a sentence end: e.g. / i.e. / vs. / an initial */
      if (t.charAt(m.index) === '.' && /(^|[\s(])(e\.g|i\.e|vs|etc|no|[A-Z])\.$/i.test(t.slice(Math.max(0, m.index - 4), m.index + 1))) continue;
      end = m.index + m[0].length; break;
    }
    out.push(t.slice(i, end)); i = end;
  }
  return out;
}
function quoteOf(pe, text) {
  text = text.trim(); var plain = text;
  if (text.length > 280) { plain = text.slice(0, 277); plain = plain.slice(0, plain.lastIndexOf(' ')).replace(/[,;:\u2013\u2014-]$/, ''); text = plain + '\u2026'; }
  return { pe: pe, plain: plain, text: text };
}
/* a place's reading matter as small quotes, in order: a sentence or two each */
function chunksOf(paras, max) {
  var out = [];
  for (var i = 0; i < paras.length && out.length < max; i++) {
    var ss = sentences(words(paras[i])), cur = '';
    for (var k = 0; k < ss.length; k++) {
      if (cur && (cur.length >= 90 || cur.length + ss[k].length > 230)) { out.push(quoteOf(paras[i], cur)); cur = ''; if (out.length >= max) break; }
      cur += ss[k];
    }
    if (cur && out.length < max) out.push(quoteOf(paras[i], cur));
  }
  return out;
}
var HEADSEL = 'h1,h2,h3,h4,.wk-meta';
function isHead(e) { return /^H[1-4]$/.test(e.tagName) || e.classList.contains('wk-meta'); }
/* part of the page's own reading matter, on show, and not in a menu, a footer, a caption, a quote from someone else, or a layer */
function readable(e) {
  if (!e || e.closest('[hidden],nav,footer,figure,blockquote,dialog,button,form,[data-curio],.ov,.lh-ov,[aria-hidden="true"]')) return false;
  var r = e.getBoundingClientRect(); if (!r.width && !r.height) return false;
  var v = vis(e); if (v.hid || v.fx) return false;
  return w.getComputedStyle(e).visibility !== 'hidden';
}
function askAbout(h) { return /[?!.]$/.test(h) ? '\u201c' + h + '\u201d Should I tell you about this part?' : 'Should I tell you about \u201c' + h + '\u201d?'; }
function quoteStep(ask, q) {
  return { ask: ask, dyn: function () { return { say: 'Amrit writes: \u201c' + q.text + '\u201d', range: findRange(q.pe, q.plain) }; } };
}
function listStep(ask, list) {
  return { ask: ask, dyn: function () {
    var names = [], marks = [], lis = list.children, i;
    for (i = 0; i < lis.length && names.length < 6; i++) {
      if (lis[i].tagName !== 'LI') continue;
      /* each item's name: its bold words, or else its first words on show. Only the names are marked on the page */
      var strong = lis[i].querySelector('b,strong,h3,h4,h5,dt'), nm = strong ? words(strong) : '', tw = d.createTreeWalker(lis[i], NodeFilter.SHOW_TEXT, null), n, rg = d.createRange();
      if (nm) rg.selectNodeContents(strong);
      while (!nm && (n = tw.nextNode())) { if (!/\S/.test(n.nodeValue) || n.parentElement.closest('[aria-hidden="true"]')) continue; nm = n.nodeValue.replace(/\s+/g, ' ').trim(); rg.selectNodeContents(n); break; }
      if (nm) { names.push(nm); marks.push(rg); }
    }
    return { say: 'This part lists: ' + names.join('; ') + '.', range: marks[0] || null, more: marks.slice(1) };
  } };
}
/* What Curio says on the other pages: the thinking behind a part, an everyday comparison, or a link to his other work. Never a repeat of the page.
   Facts about Amrit come from his pages; the comparisons are Curio's. at = start of the heading, in page order. If a page changes, read its lines again. */
var DEEP = {
  "zhero.html": [
    { more: [{ mark: "Feb 2017 \u2013 Oct 2018", q: "How long did Zhero run?", say: "Less than two years, from February 2017 to October 2018.\n\nAmrit was co-founder and creative director. Before it he was a designer at Lee Cooper. After it he moved into UI design." }],
      row: "What is Zhero?", at: "Zhero Denim", ask: "Should I tell you about Zhero?", say: "A bag brand Amrit started with his co-founders from NIFT. Unisex bags in denim and leather, made by hand in India.\n\nThey did the brand, the strategy and the concept themselves, and launched at Cyber Hub in Gurgaon. So he made things you can hold before he designed software.", mark: "We built the brand, the strategy and the concept ourselves" },
    { more: [{ q: "What did the brand stand on?", say: "Two words, pride and fashion. The line was #BeProudBeFashionable.\n\nDenim carried both. It started as workwear, was once seen as rebellious, and became an everyday classic. In India it began as the humble dungaree.", mark: "the brand stood on two words" }],
      row: "What does the name Zhero mean?", at: "The idea", ask: "Should I explain the name Zhero?", say: "Zhe plus hero. Zhe is neither he nor she, so it is one word for anyone.\n\nThey felt that \u201chero\u201d and \u201cheroine\u201d split courage by gender. They wanted a word for anyone who rolls up their sleeves and steps out for what they believe in. The bags are unisex too.", mark: "Everyone could be a Zhero." },
    { more: [{ q: "Who were the bags for?", say: "People from 18 to 35: artistic, street, a little rugged and quirky.\n\nTheir research also said that people buy the story as much as the product. So every bag carried the story of denim with it.", mark: "18 to 35, artistic, street, a little rugged and quirky" },
        { mark: "nobody owned the space in between", q: "Who else was selling bags?", say: "In fabric: Skybags, Wildcraft and F Gear. In leather: Hidesign, Da Milano and Fossil.\n\nFabric was sporty and cheap, leather was premium. Nobody owned the space in between, so Zhero put denim and leather together." }],
      row: "Where did Zhero sit in the market?", at: "The research", ask: "Should I tell you where Zhero sat in the market?", say: "In the empty space between two groups. Bags were either leather and premium, or fabric, sporty and cheap. Zhero used denim with leather, at \u20b91,000 to \u20b94,000.\n\nThey were sure about prices below \u20b92,000. Above \u20b93,000 was a guess, and they wrote it down as something to test.", mark: "nobody owned the space in between" },
    { row: "What was Amrit\u2019s part in Zhero?", at: "What I did", ask: "Should I tell you what Amrit did at Zhero?", say: "The creative side: the name, the concept, the research and the brand identity. He designed bags too, like Helix and the printed range.\n\nHe also managed the people, the production and how the team worked together, from the first idea to launch day.", mark: "I also managed the people, the production pipeline" },
    { more: [{ q: "What is Helix made of?", say: "A broad cushioned handle, sweat-absorbing mesh, and a fabric that supports the back.\n\nIt was made for a laptop, books and stationery, with an easy pocket for papers and bills.", mark: "Sweat-absorbing mesh and back-supporting fabric" }],
      row: "What is the Helix bag?", at: "One bag I designed", ask: "Should I explain the Helix bag?", say: "A narrow backpack that keeps the load close to your back, so less of it hangs off your shoulders.\n\nIt started from a problem. A heavy backpack changes the way people walk, and that puts pressure on the neck, shoulders, back and knees. The narrow shape was their answer.", mark: "a narrow backpack that keeps the load close to the back" },
    { more: [{ mark: "Opal \u00b7 a clutch named after the gemstone", q: "Which bags were in the collection?", say: "Opal, a clutch. Gild Lotus and Gild Bract, two sling bags. Helix and Ulo, two backpacks. And Stud, a backpack that converts.\n\nBract\u2019s print comes from the moment when tiny leaves fall freely." },
        { q: "What is the Stud bag?", say: "A convertible backpack with a printed flap, made in rugged denim.\n\nThe look is street and quirky, which is how they described the people the brand was for.", mark: "Stud \u00b7 a convertible backpack with a printed flap" }],
      row: "Why does each bag have a name?", at: "The printed collection", ask: "Should I tell you why each bag has a name?", say: "Their research had found that people buy the story as much as the product. So each bag got its own name and story.\n\nOpal, for example, is named after the gemstone, in colours printed only for Zhero. Even the top stitching is matched to the print.", mark: "Each bag got its own name and story." },
    { more: [{ q: "What was at the stall?", say: "A pin-up wall of inspiration, swatches behind the counter, and international models carrying the range.\n\nThere is a photo of the kiosk on this page.", mark: "The kiosk had a pin-up wall of inspiration" }],
      row: "How did Zhero launch?", at: "The launch", ask: "Should I tell you how Zhero launched?", say: "At Ombre, a fair at Cyber Hub in Gurgaon. The kiosk had a pin-up wall of inspiration, with swatches behind the counter, and international models carried the range.\n\nThere was press about it too. The launch article is linked at the end of this page.", mark: "The kiosk had a pin-up wall of inspiration and swatches" },
    { row: "What were the bags made of?", at: "The range", ask: "Should I tell you what the bags were made of?", say: "Denim with leather trims, in a fabric that handled heat. You could wash the bags at home.\n\nOn some of them the leather front pocket came off. Every bag was conceived, designed and made in India.", mark: "bags you could wash at home" },
    { more: [{ q: "What did he do after Zhero?", say: "UI design, first at Great Place to Study and then at Think Matra. In 2019 he joined Airtel.\n\nThere he redesigned help in an app with over 96 million users by 2021.", from: "Work page" }],
      row: "What did Zhero teach him?", at: "What I learned", ask: "Should I tell you what Zhero taught him?", say: "How to manage people, run production and work across very different teams.\n\nZhero didn\u2019t survive. He writes that they fought for it and lost. It also taught him never to let something go easily, and he says he carries that into every product he designs.", mark: "it taught me how to manage people" },
    { row: "What are the links at the end?", at: "In the press", ask: "Should I tell you where these links go?", say: "Two are articles from that time: one about the launch, one a review of the bags.\n\nThe brand research on Behance has the full study behind the market map on this page. The catalogue has the bags and accessories.", mark: "Brand research" }
  ],
  "about.html": [
    { more: [{ q: "How long has he worked on AI?", say: "The last 3 years, out of 13 in design and 6 in product.\n\nAt Sirion the AI reads contracts and a person checks the result. Auto Extraction, one of those projects, is live. Outside work he designed Curiofinds, where AI turns articles into short idea cards.", mark: "13 years in design" },
        { q: "Where is Amrit based?", say: "Noida, India.", mark: "Noida, India" }],
      row: "How did he get into product design?", at: "I design for difficult", ask: "Should I tell you how he got into product design?", say: "He came through graphic design, fashion and a denim label he co-founded.\n\nFirst Lee Cooper, for almost four years. Then his own bag brand, Zhero Denim. Then Airtel, and one of India\u2019s largest consumer apps. He says that route still shapes how he works: he looks for the structure under a screen and removes what competes for attention.", mark: "reduce what competes for attention" },
    { more: [{ mark: "What stayed: hierarchy, typography, rhythm, respect for constraints", show: "#ct0", q: "What did graphic design leave him with?", say: "Hierarchy, typography, rhythm and respect for constraints.\n\nTwo more things stayed from NIFT and Lee Cooper. Layout decides what people see first and what waits. And a beautiful idea still has to survive production, and the hands that make it." },
        { show: "#ct2", mark: "decision systems, provenance, actions you can undo", q: "What does he look for in AI design?", say: "He wants people to see where an answer came from, undo an action, and check before the next step.\n\nTwo of his projects show it. In Auto Extraction, one click opens the sentence a value came from. In Search, the AI asks first when a wrong guess could change the answer a lot." }],
      row: "What did he do at Airtel?", at: "A career made", show: "#ct1", ask: "Should I tell you about the Airtel years?", say: "He redesigned help and support in the Airtel Thanks app. More than 3 million people a day used it.\n\nOne issue alone was driving over four million calls. So instead of a menu, he designed help around what people were most likely calling about. Calls went down 9% and daily engagement went up 15%.", mark: "one unclear choice becomes millions of moments of friction" },
    { more: [{ mark: "A working prototype in HTML, built with AI tools", q: "What does he build prototypes with?", proof: true, say: "HTML, with AI tools. People react to the real thing instead of a picture of it.\n\nYou can try one. On the Auto Extraction page there is a working review screen: click Accept and it hands over to you." }],
      row: "How does he work?", at: "Hypothesis", ask: "Should I give you an example of how he works?", say: "In four steps: write down what he thinks is true, build it, let people try it, change it.\n\nIn his Sensitivity project he expected people to want a question from the AI when a payment date was missing. Seven people tried it, and nobody wanted to be asked. They didn\u2019t know the date. Finance did. So the design changed.", mark: "What they do counts for more than what they say." },
    { row: "What was his UX India idea?", at: "This idea was picked", ask: "Should I tell you about his UX India idea?", say: "An AI that helps people review a contract. It pointed to the risky parts, suggested fixes and drafted replacement clauses.\n\nIt was picked for a Lightning Talk at UX India 2023 in Bengaluru. The first concept and the talk were his. A version shipped in Sirion later, and he is clear that he didn\u2019t work on that one.", mark: "I didn\u2019t work on the version that later shipped" },
    { more: [{ mark: "Bachelor of Design", q: "Did he study design?", say: "Yes. A Bachelor of Design from NIFT Chennai.\n\nHe also did Design Thinking from Stanford, online. The latest is a strategy and leadership programme at XLRI, from 2025 to 2026, while working at Sirion." },
        { q: "What does he learn at home?", say: "To watch what people do, not what they say.\n\nHis daughter rarely explains where something failed. She pauses, tries something else, or leaves. He tests his work the same way: what people do counts for more than what they say.", mark: "My daughter rarely explains where an experience failed." }],
      row: "How much experience does he have?", at: "Experience", ask: "Should I sum up his experience?", say: "13 years, from Lee Cooper to Sirion.\n\nHe started in graphic and product design, then ran his own denim bag brand from 2017 to 2018. After two short UI jobs he joined Airtel in 2019, and Sirion in 2021.", mark: "Co-founder and Creative Director" }
  ],
  "work.html": [
    { more: [{ q: "What else does he do at Sirion?", say: "AI contract onboarding, and how contracts relate to each other.\n\nHe also works on when AI should explain, suggest, act, or stay out of the way. Sensitivity, further down this page, is his own work on that question. And he reviews work and supports other designers on the team.", mark: "I review work and support other designers on the team." }],
      row: "What does he do at Sirion?", at: "Sirion", ask: "Should I explain his job at Sirion?", say: "He designs contract software for legal teams at global companies. Sirion is used by companies like IBM and Vodafone.\n\nHe designed Auto Extraction, its AI contract review, end to end. He also works on how contracts relate to each other, and on when AI should explain, suggest, act or stay out of the way.", mark: "when AI should explain, suggest, act or stay out of the way" },
    { more: [{ mark: "AskSirion search, charts and deal-level listing", q: "Is this search live?", say: "Partly. AskSirion search, charts and deal-level listing are live. Generated columns, clause history and policy checks are still being built.\n\nOne thing the team noticed after shipping: more people now start by typing instead of using filters. They don\u2019t have an exact measurement yet.", from: "Search case study" }],
      row: "What is an example of a policy change?", at: "Did it find every", ask: "Should I give you an example of a policy change?", say: "A company decides that suppliers must report a data breach within 24 hours. Someone now has to find every contract that doesn\u2019t meet it.\n\nOne contract may allow a longer time. Another may not have the clause at all. A third was signed before the policy. This project starts from that search.", mark: "someone has to find every contract that no longer meets it" },
    { row: "Why did people want AI search?", at: "Background", ask: "Should I tell you why people wanted AI search?", say: "They got used to asking AI tools in plain language, and expected the same from their contracts.\n\nSo search had to work from a question written the way people speak, not only from exact words. IBM\u2019s legal team gave feedback, and showed the problem at a much larger scale.", mark: "they expected the same from their contracts" },
    { row: "Why is finding the right term hard?", at: "Problem", ask: "Should I explain why the right term is hard to find?", say: "Contracts don\u2019t stand alone. One supplier can have a master agreement, several smaller ones, and amendments that change the first terms.\n\nSo finding the right text is only half of it. You also need to know which contract it belongs to, and if a later one changed it.", mark: "which term actually applies" },
    { more: [{ q: "What if a question is unclear?", say: "Search asks first, when a wrong guess could change the answer a lot.\n\n\u201cContract value\u201d is one example. It could mean the total, the committed value or the yearly spend. If one meaning is much more likely, search uses it and shows that it did.", mark: "search asks before it proceeds" }],
      row: "How did search results change?", thenRow: "Open the Search case study", at: "What I did", ask: "Should I tell you how search results changed?", say: "They now follow the question: a deal, a document or a chart.\n\nAt first Amrit wanted deals and engineering wanted documents. Talks with the legal experts showed that neither was right every time. It depended on what the person was trying to do.", mark: "results that follow the question", then: "search.html", thenAsk: "Should I open the full case study?" },
    { more: [{ mark: "Live in Sirion", q: "Did Auto Extraction ship?", say: "Yes, it is live in Sirion.\n\nIn the earlier group 5% of users still came back in month four. In the later group it was 23%. He calls that a signal, not proof, because the users and the AI had changed too." }],
      row: "What is Auto Extraction?", at: "Can I see the exact", ask: "Should I explain Auto Extraction?", say: "AI reads a contract and pulls out the answers. Before trusting one, a reviewer needs to see where it came from.\n\nAmrit led the design of that check, from August 2024 to January 2025. One contract can have 128 answers in it. One click on any of them opens the sentence it came from.", mark: "a contract reviewer needs to see where it came from" },
    { row: "What did AI change for legal teams?", at: "Background", ask: "Should I tell you what AI changed for legal teams?", say: "The reading. AI brings parties, dates and notice periods up front in seconds, from contracts that can be hundreds of pages long.\n\nThe checking didn\u2019t go away. A reviewer can\u2019t sign off on a value until she has seen the exact words.", mark: "in seconds" },
    { row: "What did the old screen miss?", at: "Problem", ask: "Should I tell you what the old screen missed?", say: "The way back to the words. It showed the answer and a model score, and left the reviewer to hunt for the source.\n\nThe score didn\u2019t help with a legal decision. And with the text repeated in a side panel it looked like the work was done, but checking still meant searching the contract.", mark: "model scores that didn\u2019t help a legal decision" },
    { row: "How does Auto Extraction work now?", thenRow: "Open the Auto Extraction case study", at: "What I did", ask: "Should I explain how Auto Extraction works now?", say: "Every AI value opens its source sentence. The contract is on the left and the fields are on the right, with accept and edit on each.\n\nThe reviewer reads the sentence, accepts or corrects the value, and the next one comes to her.", mark: "the next value comes to her", then: "auto-extraction.html", thenAsk: "Should I open the full case study?" },
    { more: [{ mark: "Case study isn\u2019t public yet", q: "Can I read the Reach case study?", say: "Not yet, it isn\u2019t public.\n\nThe walkthrough on this page shows the idea. Someone asks the AI to make one clause mutual. The change lands in place, and the other clause it affects is flagged, with a fix ready to review." }],
      row: "What is Reach?", at: "If I accept it", ask: "Should I explain Reach?", say: "It answers one question: if I accept this edit, what else changes?\n\nA suggested edit also flags the other clauses it would break, with a fix ready to review. Amrit did the concept, the interaction design and the prototype. It is a concept, not in the product yet.", mark: "flags the other clauses it would break" },
    { row: "What is Sensitivity?", thenRow: "Open the Sensitivity case study", at: "Does it need me", ask: "Should I explain Sensitivity?", say: "His idea for when an AI should speak up. Findings are ranked by what is at stake, not by how sure the AI is.\n\nThen it stays quiet, gives a hint, or interrupts. Seven people have tried an early prototype. It is a concept, with a story and a full paper on this site.", mark: "ranked by what\u2019s at stake, not by confidence", then: "sensitivity-scroll.html", thenAsk: "Should I open the case study?" },
    { more: [{ q: "How big was Airtel Thanks?", say: "Over 96 million users by 2021. More than 3 million people a day used help and support, the part Amrit redesigned.\n\nAt that size one problem adds up. One issue alone was driving over four million calls.", mark: "over 96 million users by 2021" }],
      row: "What did he do at Airtel?", at: "Bharti Airtel", ask: "Should I tell you what he did at Airtel?", say: "He redesigned help and support in the Airtel Thanks app, used by more than 3 million people a day.\n\nOne issue alone was driving over four million calls. So instead of a menu, he designed help around what people were most likely calling about. Calls went down 9% and daily engagement went up 15%.", mark: "what people were most likely calling about" },
    { row: "Where did he work before Airtel?", at: "Earlier", ask: "Should I sum up his earlier jobs?", say: "At Lee Cooper first, as a graphic and product designer, for almost four years. Then he co-founded his own bag brand, Zhero Denim.\n\nAfter that came two short UI jobs, at Great Place to Study and Think Matra. He joined Airtel in 2019.", mark: "Co-founder and Creative Director" },
    { more: [{ q: "Has his work won anything?", say: "Yes. Best AI-Driven Design Concept, at Sirion, in 2024.\n\nA year earlier, his concept for AI-assisted contract review was picked for a Lightning Talk at UX India 2023 in Bengaluru.", mark: "Best AI-Driven Design Concept" }],
      row: "What did he study at XLRI?", at: "Education", ask: "Should I tell you about XLRI?", say: "Strategy and leadership, in an executive programme from 2025 to 2026. He did it while working at Sirion.\n\nHis degree is in design, a Bachelor of Design from NIFT Chennai.", mark: "Executive Development Program in Strategy and Leadership" }
  ],
  "curiofinds-story.html": [
    { more: [{ q: "What did Amrit do himself?", say: "He designed it, wrote its rules, and built it with Claude, ChatGPT and Codex.\n\nAI writes the code. His job is to say exactly what the product should do, and to check what comes back. New AI steps run on made-up answers first, and use a real model only after he approves.", mark: "I designed it, wrote its rules, and built it with Claude, ChatGPT and Codex." },
        { mark: "I haven\u2019t launched it widely yet.", q: "Is Curiofinds launched?", say: "It is live, but he hasn\u2019t launched it widely yet.\n\nThe plan is to start with designers, from his own LinkedIn, and to invite a small group first. He wants to see if people open a second card and come back.", from: "How I plan to get it to people" }],
      row: "What is Curiofinds?", at: "Curiofinds", ask: "Should I explain Curiofinds?", say: "A feed of short idea cards for designers and product people. AI turns good articles into cards, and code checks each card against its article before it goes live.\n\nIt watches 192 sources every day. If there is no exact quote from the source, there is no card.", mark: "code checks each card against its article before it goes live" },
    { more: [{ q: "What was wrong with the first cards?", say: "Many were weaker than the ones he had picked by hand. One article on empathy mapping became two cards that made little sense alone.\n\nWhat he took from it: more cards doesn\u2019t mean more knowledge. A card has to carry one complete idea.", mark: "One empathy-mapping article became two cards that made little sense alone." }],
      row: "How did Curiofinds start?", at: "It started as", ask: "Should I tell you how Curiofinds started?", say: "With about 50 design ideas, picked by hand.\n\nThen he let AI try. 8 articles became 19 cards, and many were weaker than the hand-made ones. That test set the direction. In late October came the rule that everything else rests on: no exact quote from the source, no card.", mark: "A card has to carry one complete idea." },
    { more: [{ mark: "Designers, PMs, AI builders", q: "How is it different from Deepstash?", say: "Deepstash leans on books, habits and psychology, for curious people in general. Curiofinds is for designers, PMs and AI builders, and leans on research and industry articles.\n\nThe source is different too. On Curiofinds every card links the passage it came from." },
        { mark: "\u201cDiscover ideas worth saving\u201d says more than", q: "What did the market research change?", say: "How he describes Curiofinds. He now says \u201cDiscover ideas worth saving\u201d instead of \u201cAI-powered short-form blogging\u201d.\n\nHe had compared it with more than 14 products by then, on who they are for, how long the pieces are and what people use them for." },
        { q: "Is all of this comparison built yet?", say: "No. The dots show where Curiofinds is heading, and not all of it is built yet.\n\nHe also says the charts are his own view of the market, from his research, and not measured data.", mark: "the dots show where it\u2019s heading" }],
      row: "What did he compare Curiofinds with?", at: "Who else does this", ask: "Should I tell you what he compared Curiofinds with?", say: "More than 14 products, like Substack, Medium, Readwise, Blinkist and Feedly, before he built more.\n\nDeepstash came out closest. He gave it 90%, and says plainly that these scores are his own early estimates, not measurements.", mark: "I mapped where Curiofinds sits" },
    { row: "When is Substack better?", at: "Substack fits", ask: "Should I explain when Substack is better?", say: "When you want to follow writers, build an audience or earn from writing.\n\nCuriofinds fits better when you want one useful idea in 60 seconds, or want to turn articles into something you can use again. He calls this a guess that he still has to test.", mark: "Learn a useful idea in 60 seconds" },
    { more: [{ q: "How will he know the launch works?", say: "He will invite a small group and watch, not coach.\n\nHe is looking for four things: they open a second card, click the source, share something, and come back. A newsletter comes later, once good cards keep coming at a steady pace.", mark: "Watch, don\u2019t coach" }],
      row: "What is the launch plan?", at: "How I plan to get", ask: "Should I explain the Curiofinds launch plan?", say: "Start with designers, design learners and people curious about research. He will post from his own LinkedIn, one find at a time, not from an empty brand page.\n\nThe reaction he wants is \u201c\u0905\u0930\u0947, \u092f\u0947 \u0924\u094b \u092e\u0948\u0902\u0928\u0947 \u0938\u094b\u091a\u093e \u0939\u0940 \u0928\u0939\u0940\u0902 \u0925\u093e!\u201d, \u201cOh, I never thought of that.\u201d It is a plan, nothing is running yet.", mark: "Watch, don\u2019t coach" },
    { more: [{ mark: "Write like a person thinking aloud", q: "How does he write about Curiofinds?", say: "Like a person thinking aloud. He starts with something he noticed, explains the idea, and names Curiofinds only after that.\n\nHe also keeps what the source says apart from his own opinion." }],
      row: "How does he decide what to post?", at: "Don\u2019t", ask: "Should I tell you his test before posting?", say: "With one question: would I say this to another designer in conversation?\n\nSo there is no \u201cAgree?\u201d to get comments, no pile of hashtags, and not every post is about the product.", mark: "would I say this to another designer in conversation?" },
    { more: [{ mark: "Every card is true", q: "Which rules can block a card?", say: "Two can stop it completely. It must be true: no exact quote from the source, no card, and every number must be in that quote. And the source must be one tap away.\n\nTitles have a rule too. A title can show what is interesting, but it can\u2019t claim more than the article does." },
        { q: "What happens when good cards run out?", say: "The feed says so, instead of filling up with weak cards.\n\nIt is one of his 8 main rules: always a next discovery, never filler. There is a test for it as well, so the feed ends honestly.", mark: "When good matches run out, it says so instead of padding the feed." },
        { q: "What should each part of a card do?", say: "The title earns attention, the summary earns understanding, and the source earns trust.\n\nOne card holds one idea, and it should be clear in three seconds.", mark: "The title earns attention, the summary earns understanding" }],
      row: "What are the rules for a card?", at: "I wrote the rules", ask: "Should I explain the rules for a card?", say: "There are 140, and 8 of them matter most. When two clash, the lower number wins. Rule 1 is that every card is true.\n\nHe wrote them down because AI tools forget. A new chat could bring back an old decision or make up a new rule, so one master page holds them all.", mark: "the lower number wins" },
    { more: [{ q: "Where is AI not used?", say: "In search and scrolling. They use the cards already in the library, with no paid AI.\n\nAI is used only when something new has to be read, written or checked. So browsing and search still work when the AI is switched off.", mark: "Search and scrolling use the cards already in the library, with no paid AI." },
        { mark: "Finds fresh sources online", q: "What is Discovery not allowed to do?", say: "It finds fresh sources online. It can\u2019t write, judge or rank.\n\nEvery part has one thing it must never do. The Writer, for example, can\u2019t search the web and can\u2019t skip the evidence check." }],
      row: "What are the seven parts?", at: "Seven parts", ask: "Should I explain the seven parts of Curiofinds?", say: "Search, Discovery, Writer, Evidence check, Connections, Feed and Memory. Each one does one job.\n\nEach also has one thing it must never do. The Evidence check, for example, can\u2019t pass a claim just because it sounds interesting.", mark: "each has one thing it must never do" },
    { more: [{ mark: "because the writer can\u2019t grade its own work", q: "Why is the checker separate?", say: "Because the writer can\u2019t grade its own work. So another part reads every card against the article.\n\nHe calls this the main choice in the whole pipeline: one part finds, another writes, and a separate one checks." },
        { mark: "It found gaps, like cut-off quotes and missed duplicates", q: "What did the December audit find?", say: "Gaps, like cut-off quotes and duplicates that were missed. It was the first full look at all 13 stages.\n\nRight after it he went to 192 sources, reading the whole article, and longer quote checks." }],
      row: "How is a card made?", at: "How a card gets made", ask: "Should I explain how a card is made?", say: "There are two ways in. The daily run picks the best article of the day, or a reader pastes a link.\n\nAfter that both go the same way: understand the whole article, write the card, match each claim to a quote, check it separately, look for duplicates. It is 13 stages in all.", mark: "Both go through the same checks." },
    { row: "What is Curate?", at: "Curate", ask: "Should I explain Curate?", say: "The box where a reader pastes a link or some text. Their source goes through the same checks as the daily run.\n\nThe card comes back as a private preview. The reader can edit it, save it or publish it.", mark: "Their source comes first." },
    { more: [{ q: "What stops a card from publishing?", say: "A missing exact quote, or a number the quote doesn\u2019t support. Both block it.\n\nA card that didn\u2019t pass also can\u2019t show up on the wall or under related ideas.", mark: "Exact quote and number support on every card" },
        { q: "What came first in the pipeline?", say: "Cards backed by a source, reading the full article, and an independent checker. That was 28 and 29 October.\n\nIn the next two days he put quality before the number of cards. In early November finding, writing, checking and linking became separate jobs.", mark: "Source-backed cards, full-article reading, an independent checker" }],
      row: "What works without AI?", at: "Curate", ask: "Should I tell you what works without AI?", say: "Browsing and search. They only use cards that are already in the library.\n\nIt is one of the most important tests: if browsing breaks when the AI is off, it has to be fixed before release.", mark: "Browsing and search work with AI switched off" },
    { more: [{ q: "What is kept in code, not in prompts?", say: "Anything that must never happen: the quote check, the number check and the budget limit.\n\nPrompts guide the model, but they don\u2019t hold every time. So the things that can\u2019t go wrong are not left to a prompt.", mark: "So anything that must never happen lives in code" },
        { mark: "The checker gave 93/100 to a card rejected for weak insight.", q: "What went wrong while building Curiofinds?", say: "The checker gave 93 out of 100 to a card that was rejected for weak insight. So the score became advice, and the exact-quote check stayed a hard stop.\n\nSources pushed back too: broken feeds, blocked articles, pages with no text. Those are skipped. Without real source text no card gets written." },
        { q: "What happened with money?", say: "Hosting credits ran out in the middle of the build.\n\nHe moved testing to a local lab, sent changes in fewer batches, and put every paid step on a budget.", mark: "Hosting credits ran out mid-build." }],
      row: "What does he do when something fails?", at: "AI writes the code", ask: "Should I tell you what he does when something fails?", say: "First he finds out what was wrong: the code, or his spec. Wrong code goes back and is tested again.\n\nIf his spec was wrong, he fixes the spec first, so the real problem isn\u2019t patched over.", mark: "My spec was wrong" },
    { more: [{ q: "Are the AI tests running now?", say: "Not yet. He calls it a proposal for the next build.\n\nThe checks on quotes and numbers are there already. What is still to come is a fixed set of tests that grades the AI every time a prompt or a model changes.", mark: "It isn\u2019t running or calibrated yet." },
        { mark: "Same set every time", q: "How will the tests stay fair?", say: "People first mark 20 to 30 articles by hand. Then every prompt or model runs on those same articles.\n\nThe AI judge is compared with the human scores, and some articles are kept back for the final test." },
        { q: "Why test the AI at all?", say: "A card can read well and still be wrong. And the AI can miss the best idea in an article without anyone noticing.\n\nSo the plan is to grade it on the same tests every time a prompt or model changes. A card that isn\u2019t true to its source fails, however well it is written.", mark: "A card can read well and still be wrong" }],
      row: "Why test for missed ideas?", at: "How I plan to test", ask: "Should I explain why he tests for missed ideas?", say: "Say an article has five strong ideas. The AI finds two, and both are good. Everything looks fine.\n\nBut it missed three, and checking only the published cards would never show that. So he plans to test what the AI leaves out, too.", mark: "Checking only the published cards would never show the three it missed." },
    { row: "What would success look like?", at: "What\u2019s next", ask: "Should I tell you what success looks like for Curiofinds?", say: "People save a card for a real task, and come back to it.\n\nThe order is: run the AI tests first, then put it in front of real readers, starting with designers and UX researchers.", mark: "people save a card for a real task and come back to it" },
    { more: [{ q: "What is new in the app?", say: "You can tag people on a card: pick them or type an email, add a note, send.\n\nPeople on Curiofinds see it in Updates. An email address gets a short email with the card.", mark: "New: tag people on a card" }],
      row: "Why was the phone designed first?", at: "See it in use", ask: "Should I tell you why the phone came first?", say: "Because Curiofinds is meant for a few spare minutes in the day.\n\nSo the main buttons are at the bottom, the header shrinks once you scroll, and sharing slides up to where your thumb already is. Every screen in the walkthrough is from the live site.", mark: "Sharing slides up from the bottom, where your thumb already is." },
    { more: [{ q: "Why is only the mascot colourful?", say: "So the cards are easy to read. The rest of the site stays plain and quiet.\n\nTwo colours carry the brand: Curio green and the orange ball.", mark: "The rest of the site stays plain and quiet, so the cards are easy to read." },
        { q: "Which colours does Curiofinds use?", say: "Curio green and the orange ball. Cards rotate through six soft pastels, and everything else is ink on grey.\n\nThe type is Inter throughout. Only \u201cfinds\u201d in the logo is in a serif italic.", mark: "Two brand colours do the work: Curio green and the orange ball." }],
      row: "Who is Curio?", at: "Curio, the mascot", ask: "Should I tell you about me?", say: "That\u2019s me. I am the mascot of Curiofinds: curious, thoughtful and playful.\n\nI am in the films, in the logo, and in Ask Curio. Here on Amrit\u2019s site I walk you through his work. When my orange ball glows, I am thinking.", mark: "Curious. Thoughtful. Playful." },
    { more: [{ q: "What does he do with weak cards?", say: "He would rather show fewer cards than fill the feed with weak ones.\n\nEven a high score doesn\u2019t save a weak card. One got 93 out of 100 from the checker and was still rejected.", mark: "I\u2019d rather show fewer cards than fill the feed with weak ones." }],
      row: "What did Curiofinds teach him?", at: "What I learned", ask: "Should I tell you what Curiofinds taught him?", say: "That the rules mattered more than the screens. A card is only useful if it\u2019s true.\n\nSo most of his decisions were about what a card may say, and what gets checked before anyone reads it.", mark: "the rules mattered more than the screens" }
  ],
  "search.html": [
    { more: [{ q: "What was Amrit\u2019s role?", say: "Designer, alongside a co-designer.\n\nThey worked with PMs, engineers, legal engineers and legal experts. His part was how search should behave for the person using it. Engineering built the agent and tested it.", mark: "I worked on this alongside a co-designer" },
        { q: "Where did the push for AI search come from?", say: "From the market. Once people got used to asking AI tools in plain language, they expected the same from their contracts.\n\nSo search had to work from a question written the way people speak, not only from exact words.", mark: "The push for AI search came from the market." }],
      row: "What is the Search project?", at: "Did it find every", ask: "Should I explain the Search project?", say: "In Sirion, people search across thousands of contracts. The question here was where a result should land: a supplier, a deal, a document or a clause.\n\nContracts don\u2019t stand alone, and a later one can change an earlier one. So finding the text is one thing. Knowing if it still applies is another.", mark: "Where should a search result actually land?" },
    { more: [{ q: "What did IBM\u2019s legal team add?", say: "They showed how much information people deal with.\n\nWhen a supplier has many related contracts, a list of matching documents doesn\u2019t explain the whole situation. That made the team look beyond finding the documents.", mark: "the scale of information people were dealing with" },
        { mark: "a renewal date coming up, a new regulation, and a supplier", q: "When do people come to search?", say: "The clearest moment is a policy change: someone needs to know which contracts don\u2019t meet the new rule.\n\nOthers are a renewal date coming up, a new regulation, or a supplier the business is starting to worry about.", from: "the top of this page" }],
      row: "Why is contract search hard?", at: "The scale problem", ask: "Should I explain why contract search is hard?", say: "Take a new rule: suppliers must report a data breach within 24 hours. Which contracts don\u2019t meet it?\n\nSearch can find different periods in different documents, and an amendment may have changed one of them. The person still has to work out which term applies.", mark: "The answer may depend on a whole family of agreements." },
    { more: [{ q: "Why did Amrit want deals first?", say: "Because the meaning often comes from how agreements, amendments and supporting documents relate, not from one matching document.\n\nIt is good when the answer covers the whole deal. He names the weak side too: it is slow when someone just needs one document.", mark: "I wanted results to land on the deal" },
        { q: "Why did engineering want documents first?", say: "It follows how the system finds text, and it is good when the question is about one document.\n\nIt is weak when an amendment somewhere else changed the term. Then the document you land on doesn\u2019t tell the whole story.", mark: "Engineering favoured document first" },
        { q: "What was still not proven about search?", say: "That people could find their answer and read it correctly. The team had set how search should behave, and he says that by itself is not proof.\n\nNext they would check if people can finish a search, notice when it understood them wrong, and trace an answer back to the contract.", mark: "it did not by itself prove that people could consistently find and correctly interpret their answers" },
        { q: "When does a document-first result work?", say: "When the question is about one document, like \u201cWhich document contains the notice period?\u201d\n\nIt is weak when an amendment somewhere else changed the term.", mark: "Good when the question is about one document." },
        { q: "When does a deal-first result work?", say: "When the answer covers the whole deal, like \u201cWhat is the effective notice period for this deal?\u201d All the related agreements have to count.\n\nIt is slow when someone just needs one document.", mark: "Good when the answer spans the deal." },
        { q: "Which was right, deals or documents?", say: "Neither, every time. It depended on what the person was trying to do.\n\nThe legal experts pointed out that people can search for the same thing and still want something different. So the team set a result for each kind of question.", mark: "Neither hierarchy was right every time." },
        { q: "Do the search patterns cover every question?", say: "No. They show the expected behaviour for six typical questions, shaped with a question bank the team already had.\n\nHe adds that they are not checked answers from the agent.", mark: "not an exhaustive mapping of every question" },
        { q: "What changed in search results?", say: "They stopped following one fixed order. The level, the columns and the proof now adapt to the question.\n\nAsk about a deal, and you get one answer with the contracts behind it. Ask where a term is, and you get the document and the place in it.", mark: "We moved from a fixed result hierarchy to an intent-dependent presentation model." },
        { q: "What does AskSirion show for data?", say: "Charts, by customer and by region, with the matching contracts one click away.\n\nThat part is already live in Sirion.", mark: "AskSirion answers with charts and a table of the matching contracts." },
        { q: "Who built the search agent?", say: "Engineering built it and tested it against a question bank.\n\nAmrit, with the team, shaped how it should behave for people: where a result lands, when it asks first, and what proof it shows.", mark: "Implementing the agent and evaluating its performance" }],
      row: "How did the team decide on results?", at: "From a fixed", ask: "Should I tell you how the team decided on results?", say: "Amrit wanted results by deal. Engineering wanted them by document. Both had a good reason.\n\nThe legal experts showed that people can search for the same thing and be trying to do something different. So the result now follows the question, and each kind of question has its own kind of result.", mark: "they may be trying to do different things" },
    { more: [{ q: "Did people use thumbs up and down?", say: "Almost nobody did.\n\nThere were suggested next questions too, like in early AI search tools. They didn\u2019t solve the real problem: the question people had just asked could mean more than one thing.", mark: "Almost nobody used the thumbs." },
        { mark: "Committed value", q: "What can \u201ccontract value\u201d mean?", say: "Four things: total contract value, committed value, maximum value or estimated yearly spend.\n\nIf one is much more likely and a mistake would change little, search uses it, shows that it did, and lets you change it. If not, it asks." },
        { q: "Does the AI make the legal decision?", say: "No. It shows the conflict and the documents behind it, and the person decides.\n\nAmrit calls that the important part. A conflict should be visible, but the system shouldn\u2019t simply decide it for the person.", mark: "The system shouldn\u2019t simply make the legal decision for the person." },
        { q: "What makes a question unclear?", say: "When it can mean several things. \u201cWhich contracts don\u2019t meet the new 24-hour policy?\u201d could mean a longer period, a missing clause, or contracts signed before the policy.\n\nEach of those gives a different list.", mark: "Does that mean contracts with a longer reporting period?" },
        { q: "What does the clarifying card do?", say: "It lets people choose what they meant, or write it in their own words.\n\nIt isn\u2019t meant for every search. It comes only when several meanings are possible and the wrong one could change the answer a lot.", mark: "We explored a clarifying card where users could choose what they meant" },
        { q: "Can people see the plan first?", say: "They explored it for complicated searches: a plan of what the system is going to check, shown before it runs.\n\nIt is one of the ideas on this page that he marks as an exploration.", mark: "we also explored showing a plan before the system runs" }],
      row: "When does the AI ask first?", at: "When a question", ask: "Should I explain when the AI asks first?", say: "When a wrong guess could change the answer a lot.\n\nIf the meaning is clear, search goes ahead and shows what it assumed, with a way to change it. Amrit wanted a rule for this, not a guess, so people are not asked about every search.", mark: "getting it wrong would make little difference" },
    { more: [{ q: "What if search finds nothing?", say: "The screen should tell you why. Sometimes a filter hides the right contracts. Sometimes nothing matches, and that is the real answer.\n\nThe team wanted people to see the difference, and to fix it without starting over.", mark: "a filter is hiding the relevant contracts" },
        { q: "Did people change how they search?", say: "It looks like it. Fewer people seemed to go straight to advanced filters, and more started by typing what they wanted.\n\nHe is careful here: it is something they noticed after shipping, and there is no exact measurement yet.", mark: "We don\u2019t have an exact measurement for that yet." }],
      row: "How can you fix a search?", at: "Making search", ask: "Should I explain how you can fix a search?", say: "You type what you want, and search shows how it understood you as small chips. You change one chip and keep the rest.\n\nThey also tried it as a normal sentence. It reads like text, and a part becomes editable when you use it.", mark: "people can see how search understood their question" },
    { more: [{ q: "Which part of search is live today?", say: "AskSirion search, deal-level listings, and charts for data questions.\n\nGenerated columns, clause history and policy checks are still being built. The screens on this page are from his prototype.", mark: "AskSirion search, deal-level listings and charts for data questions are live." },
        { q: "What is still being built in search?", say: "Generated columns, clause history and policy checks.\n\nA generated column is filled in by the AI in real time. It could show, for example, where contracts have conflicting terms, instead of relying only on data already stored.", mark: "We\u2019re still building generated columns, clause history and policy checks." }],
      row: "What is not solved yet in search?", at: "Where the work", ask: "Should I explain what is not solved yet in search?", say: "How to show a problem in one contract without making the whole deal look like it has the same problem.\n\nAmrit still wants to test that. He says a result should help someone understand the situation, not create another misunderstanding.", mark: "without making every contract in that deal appear to have the same issue" },
    { more: [{ q: "What else could people ask the AI to do?", say: "For example, \u201cShow me a fix plan for these breach contracts\u201d or \u201cDraft a counter-negotiation document for these contracts\u201d.\n\nThe idea is to go from a result straight to the next step. Many of these actions are still being explored.", mark: "Many more AI actions on contracts are still being explored." }],
      row: "What comes next for search?", at: "What next", ask: "Should I explain what comes next for search?", say: "Acting on what you found. You search, pick the contracts, and ask the AI to do something with them, like drafting a counter-negotiation document.\n\nHe writes that search is just the beginning. This part is still being explored.", mark: "ask the AI to act on it" }
  ],
  "auto-extraction.html": [
    { more: [{ q: "What was Amrit\u2019s role?", say: "He led the design, from exploring the problem to prototyping and testing with users.\n\nHe worked with product, engineering, AI and legal experts, from August 2024 to January 2025. One of the harder calls was with the PM, about what to do when the AI points to the wrong place.", mark: "Led the design work" },
        { mark: "The first phase shipped with assist bars", q: "Did the new design ship?", say: "Yes. The first phase is live.\n\nIt has labels in the margin, a preview of everything the AI found, a progress view, and actions to accept, edit or re-tag a value. The first two versions he tried, highlights and hover cards, did not make it.", from: "What happened after release" },
        { q: "Why is checking still hard with AI?", say: "The AI finds the values in seconds. But a reviewer can\u2019t sign off on a value until she has seen the exact words.\n\nTake a termination date. Is it the end date, or the notice date? Does another clause change it? She has to read the clause to know.", mark: "a reviewer can\u2019t sign off on a value just because the AI found it" },
        { q: "What changed for the reviewer?", say: "Before, she searched the contract for every value, read around it, and came back to accept or fix it.\n\nNow one click takes her to the sentence. She decides, and the next value opens on its own. With 128 fields in a contract, that search used to happen again and again.", mark: "Now one click takes her to the sentence" },
        { q: "What happens when the AI is wrong?", say: "She can mark the right text in one step.\n\nSometimes the value is right but the link to the passage fails. Then the extracted text still shows, so she is never stuck. That backup came out of a disagreement between Amrit and the PM.", mark: "She can re-tag the right text in one step" },
        { q: "How did he use AI on this project?", proof: true, say: "In 2024 he tested this project with a Figma prototype.\n\nToday he builds working prototypes in HTML with AI tools. The review loop on this page is one of them. You can click Accept in it yourself.", mark: "In 2024 I tested this with a Figma prototype." }],
      row: "What is Auto Extraction?", at: "An AI can extract", mark: "One click on an AI value opens the sentence it came from.", ask: "Should I explain the Auto Extraction project?", say: "AI pulls 128 fields out of a contract, like dates, parties and notice periods. A reviewer still has to check every one.\n\nThe old screen showed the answer and left her to search the contract for the proof. Amrit redesigned that check. Now one click opens the sentence a value came from." },
    { more: [{ q: "How did they know the old screen was a problem?", say: "Customers complained, and people inside Sirion said the same thing: the screen wasn\u2019t helping enough with the actual review.\n\nThe business also wanted more people to use it and less manual work. But making the AI faster would not fix that if checking stayed hard.", mark: "Customer complaints and feedback from internal users pointed to the same issue." },
        { q: "What question did he start with?", say: "How can we make it easier to check what the AI has found?\n\nMaking the AI faster wouldn\u2019t solve everything. It already took seconds. The reviewer still had to look for the proof herself, value by value.", mark: "How can we make it easier to check what the AI has found?" }],
      row: "What does checking a value look like?", at: "The problem", ask: "Should I show you what checking a value looks like?", say: "Say the AI shows a termination date. The reviewer opens the clause and asks: is this the end date or the notice period? Are there exceptions? Does another clause change it?\n\nOn the old screen she had to find that clause herself. The panel gave her the date and a model score, but not the way to the words.", mark: "they often had to search through the contract themselves" },
    { more: [{ q: "Who did he talk to?", say: "Legal experts on the project, about the new direction. He also spoke informally with members of IBM\u2019s legal team.\n\nThose talks, and going through the old screen, shaped the direction. What he found: reviewers rely on the original contract to check a value, so the contract had to be the main thing on the screen.", mark: "had an opportunity to speak informally with members of IBM's legal team" },
        { mark: "Find the original text behind an extracted value.", q: "What did he want to make easier?", say: "Three things: find the original text behind a value, correct what the AI proposed, and see what is done and what is still pending.\n\nEach one is in the shipped screen: the source opens in one click, a value can be edited or re-tagged, and there is a progress view." }],
      row: "Why do reviewers read around a value?", at: "What I discovered", ask: "Should I tell you why reviewers read around a value?", say: "Because the place changes the meaning.\n\nA party name in the opening paragraph is easy. The same name deep inside another clause might refer to something different. The old screen showed the value on its own, with scores that made sense to the AI team but didn\u2019t help with a legal decision.", mark: "The location and context help them decide." },
    { more: [{ q: "Which versions did he try?", say: "Three. Highlights in the text showed what the AI had found, but not what was done. Hover cards were good for one value, but not for 128.\n\nThen he moved the field names into the margin, where they stay visible. That one shipped.", mark: "That led to three approaches." }],
      row: "Why start with the contract?", at: "Rethinking", ask: "Should I tell you why he started with the contract?", say: "Reviewers were already reading the document. So why make them jump between it and a separate list of fields?\n\nHis first thought was to remove the right panel completely. That led to three versions: highlights in the text, then hover cards, then labels in the margin. The third one shipped.", mark: "What if we started with the document instead of the extracted data?" },
    { row: "Why were highlights not enough?", at: "First, inline", ask: "Should I tell you why highlights were not enough?", say: "They showed what the AI had found, right in the text. That part worked.\n\nBut people also had to understand a value, correct it, and know which ones were finished. A highlighted document has no place for that. So he tried a card on hover next.", mark: "highlighting was only part of the job" },
    { row: "Why did hover cards not work?", at: "Then, hover", ask: "Should I tell you why hover cards did not work?", say: "For one value they were fine. The details came up right beside the text.\n\nBut a contract can have 128 fields, and each one needed another hover. It suits a quick check, not the review of a whole agreement. So the third version keeps the labels visible all the time.", mark: "But imagine doing that across 128 fields." },
    { more: [{ mark: "What opens from an assist bar", q: "What opens from an assist bar?", say: "The review card. It shows the value, the AI\u2019s reasoning, and links into the document.\n\nThe actions are on the same card: accept it, edit it, or mark the right text. So the proof and the decision sit together." }],
      row: "Why did the margin labels work?", at: "Finally, assist", ask: "Should I tell you why the margin labels worked?", say: "They stay visible beside the document, so a reviewer always sees where the AI found something and what to open next.\n\nThe first two versions had no way to work through a whole review. With the labels she opens a field, reads the source and records her decision, all in one place. This version shipped.", mark: "a way to work through the review" },
    { more: [{ q: "What does the reviewer still do herself?", say: "She makes the judgment.\n\nThe screen finds the words, opens the next value and keeps track of what is done. Whether the value is right stays with her. Amrit removed the searching and moving around, not the decision.", mark: "leaving the actual judgment with the reviewer" },
        { q: "Can I try the prototype?", say: "Yes, it is on this page. It plays by itself at first. Click Accept and it hands over to you.\n\nThe interaction is the real one. The contract and the party names are made up.", mark: "The interaction is the real one." }],
      row: "Why does the screen wait after Accept?", at: "Making the next", ask: "Should I tell you why the screen waits after Accept?", say: "So the reviewer sees that her decision was recorded.\n\nAfter Accept, the screen shows a confirmation first. Then it opens the next field and moves the contract to its source. Amrit kept that short wait on purpose. He wanted to remove the repeated searching, and leave the judgment with her.", mark: "I deliberately kept the confirmation visible" },
    { more: [{ q: "What did he get wrong at first?", say: "He treated scanning and reviewing as the same task.\n\nHe had made the screen show one value at a time on purpose, so the reviewer could focus. In the test, people who only wanted to see what was there felt held back. He kept the slow way for checking and added a preview for scanning.", mark: "I had been treating scanning and reviewing as if they were the same task." },
        { q: "How did he run the test?", say: "With a Figma prototype and four to five people. They used it and spoke aloud while they worked.\n\nHe watched how they moved between the values and the contract, and how they took to seeing one card at a time. That is where the preview came from.", mark: "asking them to use the interface and speak aloud as they worked" }],
      row: "What did the test show?", at: "What testing", ask: "Should I tell you what the test showed?", say: "That people did two different things on this screen.\n\nFour to five people tried the prototype. Those doing a careful review liked going one value at a time. Others first wanted to see everything the AI had found, and one at a time got in their way. So he added a preview, and both shipped.", mark: "I had been treating scanning and reviewing as if they were the same task." },
    { more: [{ q: "Was the progress view based on research?", say: "No, and he says so. It wasn\u2019t measured as a user problem.\n\nHe decided it from the size of the task. With 128 fields, and people coming back several times, they need to know where they stopped. It shipped with the first phase.", mark: "It was a design decision based on the size and nature of the task." }],
      row: "Why does the review screen show progress?", at: "A review doesn\u2019t", ask: "Should I tell you why the screen shows progress?", say: "One contract can have 128 fields or more, so a review often takes several visits.\n\nWhen someone comes back, the screen shows what is complete and what still needs attention. He says openly that this was a design decision, not something they had measured.", mark: "This wasn't something we had measured as a user problem." },
    { more: [{ q: "Why not just repeat the text in the panel?", say: "The old screen did that, and it made things harder to understand.\n\nHis worry was that the normal screen would be designed around something that was going wrong. So the text is there when the link to the passage fails, and out of the way when it works.", mark: "designing the normal experience around something that was going wrong" },
        { q: "Was the backup text the final fix?", say: "No. It was for the time being, while engineering worked on the real problem: the system sometimes had the wrong position in the document.\n\nHe calls it a lesson in balancing the experience you want with what the technology can do at that point.", mark: "an interim direction" }],
      row: "What did he and the PM disagree on?", at: "Working through", ask: "Should I tell you what he and the PM disagreed on?", say: "What to do when the AI points to the wrong passage.\n\nThe PM wanted the extracted text repeated in the panel, so people could always read it. Amrit called that a reasonable concern. But repeated text had already made the old screen confusing. They agreed to keep it as a backup, only for when the link fails.", mark: "without taking over the interface" },
    { more: [{ q: "How did he want correcting the AI to feel?", say: "Like a normal part of reviewing, not like something had gone wrong.\n\nSo the edit happens on the card, next to the passage the value came from. The AI can pick the wrong value or the wrong place, and both can be fixed there.", mark: "feel like a normal part of reviewing" }],
      row: "How do people correct the AI?", at: "Letting people", ask: "Should I tell you how people correct the AI?", say: "In three ways: accept the value, edit it, or mark the right text when the AI picked the wrong one.\n\nAn Accept button alone was not enough, because the AI can be wrong about the value or about where it came from. All three shipped, on the same card as the source.", mark: "feel like a normal part of reviewing" },
    { more: [{ q: "Why shapes as well as colours?", say: "So nobody has to rely on colour alone.\n\nThere are four types to tell apart: metadata, clauses, obligations and service levels. Each has its own colour and its own shape. He calls it a small decision, but people use this tool again and again.", mark: "without relying on colour alone" },
        { q: "Why did he group the filters?", say: "Groups worked better with a large set of fields. The other option, filter chips, became crowded.\n\nThe cost was one extra click, and he names that cost on the page. Each group also shows how many fields are in it.", mark: "I chose the grouped approach because it worked better" }],
      row: "Why a dropdown for the filters?", at: "Keeping larger", ask: "Should I tell you why he chose a dropdown?", say: "Because the number of fields kept growing.\n\nHe compared two options. Filter chips made the categories easy to see, but became crowded. A grouped dropdown takes one extra click, but it needs less space and puts the fields in groups. He chose the dropdown.", mark: "finding a particular item also became harder" },
    { more: [{ mark: "2,380 users", q: "How many users are behind the 5% to 23%?", say: "860 people in the earlier group, and 2,380 in the later one.\n\nThe first group runs from September 2023 to June 2024, the second from September 2024 to June 2025. The numbers come from Heap, a tool that records how people use a product." },
        { q: "Why doesn\u2019t he call 5% to 23% proof?", say: "Three things changed at the same time as the design: the users, the mix of customers, and the AI model, which got better.\n\nAny of them could have brought people back. The team also didn\u2019t compare review time or accuracy before and after. So he doesn\u2019t claim that the design did it.", mark: "the AI model had also improved during that period" },
        { q: "What did the team not measure?", say: "How long a review took and how accurate it was, before and after the new design.\n\nHe says they should have. Coming back is a good sign, but it doesn\u2019t tell you if the work got faster or better. Next time he would set those measures before the design ships.", mark: "we didn't compare review completion time or verification accuracy" }],
      row: "What does 5% to 23% mean?", at: "What happened", ask: "Should I explain what 5% to 23% means?", say: "It is how many people still came back in month four. In the earlier group it was 5.0%, in the later one 23.1%.\n\nIt doesn\u2019t prove the design did it. The groups had different users, and the AI had improved too. So Amrit calls it a signal, not proof.", mark: "the redesign alone caused it" },
    { more: [{ mark: "The AI finding an answer is only the beginning.", q: "What is the biggest thing he learned?", say: "The AI finding an answer is only the beginning. Someone still has to decide if it\u2019s right.\n\nHe says that is the part he was designing for. The source in one click and the edit on the card are there for that decision." }],
      row: "What did he learn about measuring?", at: "What I learned", mark: "Decide what to measure before the design ships.", ask: "Should I explain what he learned about measuring?", say: "Decide what to measure before the design ships.\n\nHere they only had numbers on who came back. They had not compared review time or accuracy, so they couldn\u2019t say if checking had become faster or better. That was the thing the design was meant to improve." },
    { more: [{ mark: "The location and context help them decide.", q: "What do reviewers need to see?", say: "The text around the value.\n\nWhere a value sits, and what is written near it, tells them if it is right. That is why one click opens the sentence in the contract, and not only a copy of the words in a panel.", from: "What I discovered" }],
      row: "What changed on the screen?", at: "Start with", ask: "Should I tell you what changed on the screen?", say: "The old screen was organised around what the AI produced: values, labels and scores.\n\nThe new one starts from what the reviewer has to decide. So the contract is the main thing, the labels sit in its margin, and each one opens the value together with its proof.", mark: "what the reviewer actually needed to do" },
    { more: [{ mark: "So I kept the sequential flow for detailed review and added a separate preview", q: "How does the design support both tasks?", say: "With two ways to look at the same contract.\n\nFor checking, one card at a time, with the source beside it. For scanning, a preview that shows everything the AI found together. The preview was added after the test, and both shipped.", from: "What testing changed" }],
      row: "Which two tasks did people need?", at: "Don\u2019t confuse", ask: "Should I explain the two tasks people needed?", say: "Scanning the whole contract, and checking one value.\n\nHe first designed only for checking. In the test, people also wanted to see everything before they started. Both happen on the same page, but they need different screens: a preview for one, a review card for the other.", mark: "people also needed to scan and understand the whole document" },
    { more: [{ mark: "Sometimes the system had incorrect document coordinates.", q: "What was the technical problem?", say: "Sometimes the system had the wrong position in the document.\n\nSo a reviewer could click a value and land on the wrong passage, or on a place with no useful highlight. The whole design depends on that link, so it needed a backup.", from: "Working through the difficult parts" }],
      row: "What was the backup text for?", at: "Technical limitations", ask: "Should I explain what the backup text was for?", say: "For the times when the AI pointed to the wrong place in the contract.\n\nReviewers could still get the exact text another way, while engineering worked on the real fix. He wanted it available when needed, without taking over the screen.", mark: "provide a fallback without letting it define the whole experience" },
    { more: [{ mark: "how long people spent checking each field", q: "What would he measure next time?", say: "Three things: how long people spend on each field, how often they correct the AI, and how many reviews they finish.\n\nThose would show directly if checking got easier. Retention, the number they had, only shows that people came back.", from: "What happened after release" }],
      row: "What can\u2019t retention show?", at: "Decide what", ask: "Should I tell you what retention can\u2019t show?", say: "If the review became faster or more accurate. It only shows that people came back.\n\nThey might come back because it works better, or because the AI improved. He would rather have measured the time per field, the corrections, and how many reviews were finished.", mark: "whether review had become faster or more accurate" },
    { row: "What are the stories at the end?", at: "Some of this", ask: "Should I tell you a story from this project?", say: "The trade-offs behind this work, like what he and the PM agreed on, and what he would measure next time.\n\nHe says some of this is easier to talk through than to write down, so the page ends with his email.", mark: "worth a conversation" }
  ],
  "sensitivity-scroll.html": [
    { more: [{ mark: "I was designing an AI-first contract tool.", q: "Is Sensitivity a Sirion project?", say: "It is his own work, from 2023 to 2026.\n\nThe question came up while he was designing an AI-first contract tool. Its agent reads agreements and points out things people might need to act on." }],
      row: "What does the phone call show?", at: "When AI knows", ask: "Should I explain what the phone call shows?", say: "That the same thing can mean something different at another time. Your wife calls at 2 in the afternoon, and you might call back later. At 3 in the morning you pick up at once.\n\nSame person, same call. You react differently because you understand the situation. Amrit asks if an AI can do the same.", mark: "you understand the situation" },
    { more: [{ q: "What was the real question?", say: "Not just what to show, but when, to whom and how loudly.\n\nHe got there because a short list didn\u2019t solve it. Important isn\u2019t always urgent: one finding can wait three months, another affects a payment in fifteen minutes.", mark: "It was when, to whom, and how loudly." }],
      row: "Why are 200 findings a problem?", at: "Where it started", ask: "Should I tell you why 200 findings is a problem?", say: "A person can act on a handful. With 200 in the morning, you have only replaced reading contracts with reading AI.\n\nShowing the top five seemed reasonable. But one finding can wait three months, and another might affect a payment going out in fifteen minutes.", mark: "We\u2019d simply replaced reading contracts with reading AI." },
    { more: [{ q: "What did he decide about urgency?", say: "That it depends on the situation, not just on the finding.\n\nIn his example a payment term changes from 60 days to 45. With the payment three months away, that is a quiet update. With Finance paying at noon, it is an interruption.", mark: "Urgency depends on the situation, not just the finding." },
        { q: "What is the Acme example?", say: "At 9 AM the agent reads that Acme is paid in 60 days. At 11 AM an amendment changes it to 45.\n\nIf the next payment is three months away, the agent just updates the term. If Finance is paying at noon on the old term, it has to speak up before the money goes out.", mark: "At 9 AM, the agent reads Acme\u2019s payment term as Net 60." }],
      row: "Why does timing matter?", at: "Same finding", ask: "Should I tell you why timing matters?", say: "The finding can stay the same while the attention it deserves changes.\n\nAcme\u2019s payment term went from 60 days to 45. If the payment is three months away, the AI updates it quietly and keeps the evidence. If Finance is paying at noon with the old term, it interrupts.", mark: "What changed is how much attention it deserves." },
    { more: [{ q: "What happens after someone answers?", say: "The AI stops raising it. Finance says it is handled, and it stays quiet unless the payment details change.\n\nThe answer also becomes part of what the AI knows for its next decision.", mark: "Won\u2019t raise this again unless the payment details change." },
        { q: "Is a louder alert enough?", say: "He didn\u2019t think so. Sometimes the agent should just update the information. Sometimes it should interrupt, sometimes ask, and stop once it is handled.\n\nSo he explored four different things the agent can do, not four looks for the same alert.", mark: "whether changing the appearance of an alert was enough" },
        { q: "What does the agent do when it can\u2019t see?", say: "It asks. Here it knows that the term changed to 45 days, but it can\u2019t see when the next payment is due.\n\nSo it asks if a payment to Acme is planned this week. You can say yes, no, or \u201cnot mine\u201d. When he tested this, people didn\u2019t like being asked.", mark: "Is a payment to Acme planned this week?" }],
      row: "What are the four responses?", at: "What should the agent", ask: "Should I explain the AI\u2019s four responses?", say: "Stay quiet, interrupt, ask, or adapt once someone has handled it.\n\nAsking has a catch: it takes time. If a payment is going out in fifteen minutes, waiting for an answer may be worse than interrupting.", mark: "Someone has already handled it." },
    { more: [{ q: "What is the example with two contracts?", say: "Contract A expires in two days, but the vendor is already leaving. Contract B expires in ten days and needs a decision this week.\n\nSort by date and A comes first. Anyone who knows the situation would start with B. So the agent can read every document right and still get the order wrong.", mark: "Sort by date and Contract A comes first." },
        { q: "Does more context help the AI?", say: "Not always. An agent can know 99 things about a contract and still miss the one that matters: Finance is paying at noon.\n\nIn his example, an agent that knows only three things, but the right three, makes the better call.", mark: "What matters is the fact that could change the decision." }],
      row: "How does the AI get it wrong?", at: "When the agent gets", ask: "Should I show you how the AI gets it wrong?", say: "It can read everything right and still miss what matters, because some facts never reach the system. A renewal agreed over the phone. A supplier replaced after a meeting.\n\nSo it has to be clear about what it knows, and easy to correct. \u201cWe\u2019re already on it\u201d tells the AI something it didn\u2019t have.", mark: "Some facts may never reach the system." },
    { more: [{ mark: "What happens if this is missed?", q: "What are the four questions?", say: "What happens if this is missed? When does it start to matter? Is something missing for the decision? And who owns the decision?\n\nTogether they shape whether the agent stays quiet, shows something, asks or interrupts." }],
      row: "How did his thinking change?", at: "What the agent needs", ask: "Should I tell you how his thinking changed?", say: "He first made five levels of attention, from Nothing to Interrupt. He still finds them useful.\n\nBut the level is the outcome. The harder part is deciding which response the situation deserves. So now he starts with four questions, about consequence, time, missing information and people.", mark: "The level of attention is the outcome." },
    { more: [{ q: "How strong is the evidence for Sensitivity?", say: "It is small, and he says so. Seven people, two rounds, about two minutes each. He didn\u2019t record their roles.\n\nHe calls the results early design directions, not validated rules.", mark: "Seven people tried it across two rounds, about two minutes each." },
        { q: "What else did the test show?", say: "People wanted proof. Before trusting an urgent warning, they wanted to see the contract text.\n\nAnd a quiet message needed a \u201cRemind me later\u201d option, so they could come back to it.", mark: "People wanted to see the contract text before trusting an urgent warning." }],
      row: "What surprised him in the test?", at: "What testing changed", ask: "Should I tell you what surprised him in the test?", say: "When the payment date was missing, he expected people to want a question from the AI. Nobody did.\n\nThey didn\u2019t know the answer. Finance did. So \u201cask the user\u201d became \u201cask Finance for me\u201d. He had designed for missing information, without asking who could supply it.", mark: "without considering who could actually provide it" },
    { more: [{ mark: "Dey examined context in 2001", q: "Which research does he build on?", say: "Horvitz on when to interrupt and when to wait (1999), Dey on context (2001), and Microsoft\u2019s Human-AI Interaction Guidelines (2019).\n\nHe names them to be clear that the idea of timing and context isn\u2019t new." },
        { mark: "These are early design directions, not validated rules.", q: "Is Sensitivity finished?", say: "No. He calls these early design directions, not validated rules.\n\nThe page ends with an open question: how can an agent decide what deserves our attention, when the most important part might be something it doesn\u2019t know?", from: "What testing changed" },
        { q: "What is the hard part for the agent?", say: "It can be right about what it found and still be wrong about what matters.\n\nIt may know that a contract is expiring, but not that the supplier is being replaced. Amrit says that is the part he is interested in designing for.", mark: "The agent can be right about what it found and still be wrong about what matters." }],
      row: "What is new about this idea?", at: "Where this stands", ask: "Should I tell you what is new about this idea?", say: "Not that timing matters. Researchers wrote about when to interrupt people in 1999.\n\nWhat\u2019s different now is that an AI can find hundreds of things on its own, across documents and systems. Finding something doesn\u2019t mean knowing what a person should do about it.", mark: "The idea that timing and context affect attention isn\u2019t new." }
  ],
  "sensitivity-paper.html": [
    { more: [{ q: "Is the data in the paper real?", say: "No. Every contract, name, date and number in the examples is invented.\n\nThe research is real. Every claim about other people\u2019s work is marked \u201cverified\u201d, with its source at the end.", mark: "Every contract, name, date and number in the examples is invented for illustration." }],
      row: "What are the two versions?", at: "Sensitivity", ask: "Should I explain the two versions of this paper?", say: "The story is 10 screens. The full paper is 50 pages. Both ask how much attention a moment deserves.\n\nTwo small labels help you read it. \u201cVerified\u201d means there is a source. \u201cProposal\u201d means it is Amrit\u2019s own idea and not tested yet.", mark: "Read the story" },
    { more: [{ q: "What are the signals in a contract?", say: "Payment terms and notice windows, instead of phone calls.\n\nThe paper asks what an agent has to read about a situation before it chooses its response, and how that response should then appear on the page.", mark: "where the signals are payment terms and notice windows" }],
      row: "What does the phone call show?", at: "The same call", ask: "Should I explain the phone call?", say: "The same person calls at 2 p.m. and at 3 a.m. Nothing on the phone changes: same name, same photo, same ring.\n\nWhat changes is everything around the call, like the hour and what you know about her week. An agent is in the position of the phone. It can only see what has been written down.", mark: "the meaning of a signal is not in the signal" },
    { row: "What do the dots show?", at: "Overnight", ask: "Should I explain what each dot means?", say: "Each dot is one thing the AI concluded overnight: 200 of them, from 640 agreements.\n\nSwitch the view and watch where they go. In the feed they all look the same. Sorted, one stops you and 164 say nothing. The numbers are an example, made to show the shape of the problem.", mark: "Which ones need you?" },
    { more: [{ mark: "If each card takes 20 seconds to read and judge", q: "How long would 200 cards take to read?", say: "Over an hour, at 20 seconds a card.\n\nAnd in the feed the one that really matters looks like all the others. Sorted by Sensitivity, it is the one thing that stops you." },
        { q: "Were any findings deleted?", say: "No. Each one got the amount of attention that missing it would cost.\n\n164 of the 200 say nothing, because there is nothing to say.", mark: "Not one conclusion was deleted." },
        { q: "How is this different from a search?", say: "With a search, somebody typed a question. An agent\u2019s conclusion arrives unasked, at 3 a.m.\n\nPeople used to judge what mattered while they were looking. Now that has to be decided before anyone looks, so the agent has to do it.", mark: "An agent's conclusion lands in nobody's question." }],
      row: "How do the two views differ?", at: "What just happened", ask: "Should I explain how the two views differ?", say: "In the feed, every conclusion gets the same card. Sorted, one stops the reader, three stand out, eight get a line, twenty-four are quiet notes, and 164 say nothing.\n\nNothing was deleted. The split is invented, and he says the real one would have to be measured.", mark: "It is how few of its conclusions a person has to read." },
    { more: [{ mark: "Before the redesign, four of the five steps fell to the person.", q: "Who does the work now?", say: "Before, four of the five steps fell to the person: open each tab, read each row, remember the dates, work out what it means.\n\nNow the AI does the reading. The person\u2019s first job is to check its reason." },
        { q: "What does each decision line say?", say: "What to do, by when, and what it is worth.\n\nThe agent did the reading behind each line. The reason is one step away, in a panel under it, because people want to check it before they act.", mark: "what to do, by when, and what it is worth" }],
      row: "What changed on the contract page?", at: "The contract page", ask: "Should I tell you what changed on the contract page?", say: "The old page was like a filing cabinet: a header, forty fields, a list of documents. Everything was there, and nothing said what mattered.\n\nThe new one opens with the few things that need a person today, written as decisions. An agent reads the rest in the background.", mark: "The redesign turned that around." },
    { more: [{ q: "What can an AI read about a situation?", say: "Only what is recorded, but that is more than the contract: who owns the task, what is about to happen, what a delay would cost, and if it can be undone.\n\nHe lists seven kinds of input. One of them is what the agent knows it can\u2019t see.", mark: "Only what is recorded, but that is more than the contract." },
        { q: "Why is one fact not enough?", say: "A payment run next week is a fact, and so is Net 45. Put together, they say an invoice may go out on the wrong term.\n\nAdd that someone in Finance corrected it yesterday, and the same two facts say nothing. The meaning is in how they fit together.", mark: "None of these means anything alone." },
        { q: "Is this idea new?", say: "No, and he says so. Context-aware computing and mixed-initiative interaction have worked on it since the 1990s.\n\nThe full paper puts each older idea next to this one and says what is borrowed. His own claim is smaller: seven design decisions that can each be tested.", mark: "Judging whether and when to act is not new." }],
      row: "What are the AI\u2019s two jobs?", at: "Before attention", ask: "Should I explain the AI\u2019s two jobs?", say: "The first is to read the contract correctly. The second is to work out what it means for the person who will see it, today.\n\nA system can be good at one and bad at the other. It can know that the term is Net 45 and still not know if anyone needs that now.", mark: "These are different jobs" },
    { more: [{ mark: "an action, a time, an owner, and the money in play", q: "What made the AI interrupt?", say: "An action, a time, an owner and the money. Together they moved it from Nothing to Interrupt.\n\nTake any one of them away and it moves back. After noon it drops to a record of what was found and who was told." },
        { q: "Did a deadline move this item?", say: "No. New evidence arrived at 11, and a payment planned for 12 gave it its weight.\n\nA deadline is the other way for an item to move. The paper shows that later, with a date you can drag.", mark: "New evidence arrived at 11" }],
      row: "What did the AI need to know?", at: "The same finding", ask: "Should I tell you what the AI needed to know?", say: "That Finance has a payment run at noon, still on Net 60. With that, a quiet change becomes urgent.\n\nIt only works if the run is written down somewhere the AI can read. If Finance planned it in a meeting and nobody recorded it, the AI stays quiet, and it is wrong.", mark: "The run is in a system the agent can read." },
    { more: [{ mark: "four (Apple) felt too coarse for in-page use", q: "Why five levels?", say: "Four felt too coarse for use inside a page, and six had steps nobody could tell apart.\n\nHe says there is no evidence yet that five is right. In the evidence table it is marked as a proposal.", from: "What has and has not been tested" },
        { q: "Do readers see the level names?", say: "No. They only see what each level does on the page.\n\nSome things are easy to ignore and some are not. That is all they are supposed to feel.", mark: "The reader never sees the names." },
        { q: "What sets the level?", say: "What it would cost this person to miss it. Four facts help: how much money is at stake, how many days are left, if it can be undone, and if silence counts as a decision.\n\nThey are a first answer. The situation can still point the other way, like a supplier who is already leaving.", mark: "Four questions the contract can answer give a first reading" },
        { q: "Does the AI\u2019s confidence set the level?", say: "No. What is at stake sets how loud it is.\n\nConfidence has its own job. It sets the wording, \u201cis\u201d or \u201cappears to be\u201d, and whether the agent may act alone or must ask first.", mark: "One thing the level is never set by: how sure the agent is." }],
      row: "What are the five levels?", at: "Five levels", ask: "Should I explain the five levels of attention?", say: "Nothing, Hint, Reveal, Emphasise and Interrupt. Each one takes a bit more of the reader\u2019s attention.\n\nMost things should stay at Nothing or Hint. The level depends on what it would cost to miss the moment, not on how sure the AI is.", mark: "What it costs them" },
    { more: [{ q: "What does each number decide?", say: "Consequence decides how loud it is. Confidence decides the wording, and whether the AI may act alone.\n\nSo if it is sure about something small, it stays quiet. If it is unsure about something big, it asks a person before anything moves.", mark: "Consequence sets the level." },
        { q: "Why keep sure and important apart?", say: "Because they fail in opposite ways. If being unsure made it louder, it would shout about small things, and people would learn to ignore it.\n\nIf being sure made it quieter, it would whisper a $2M liability cap.", mark: "Because they fail in opposite ways." }],
      row: "How do confidence and importance differ?", at: "Confidence is not", ask: "Should I explain how confidence and importance differ?", say: "One is how sure the AI is that it read correctly. The other is how much it costs you if it is missed.\n\nMove the two sliders and watch the same line change. Sure and small stays quiet. Unsure and big asks a person first.", mark: "Two different numbers are easy to confuse." },
    { more: [{ mark: "the person can correct the reading in one step", q: "How can a person correct the AI?", say: "In one step, with something like \u201cAlready handled\u201d, \u201cWe are leaving this supplier\u201d or \u201cNot my contract\u201d.\n\nThat changes the record and the next decision on this item. It doesn\u2019t retrain the AI, and he says the design should not promise that it does." }],
      row: "What could the AI not know?", at: "Sure about", ask: "Should I tell you what the AI could not know?", say: "That Supplier A was being let go, if that was only spoken and never written down.\n\nIt read both contracts perfectly, and reading them again wouldn\u2019t help. So the AI should show what its judgment rests on, in one line, and let a person correct it.", mark: "no amount of re-reading the contract would fix that" },
    { more: [{ q: "What happens after the deadline?", say: "A plain record stays: \u201cAccepted on 22 May by no reply.\u201d There is no alarm.\n\nHe explains why: it is now a fact, not a decision.", mark: "Accepted on 22 May by no reply." }],
      row: "What does the date slider show?", at: "The deadline climb", ask: "Should I explain the date slider?", say: "How one item gets louder as its date comes near. Here, no reply by 22 May counts as acceptance.\n\nDrag the date. First there is a small grey line, then the reason appears, then it moves to the top, and in the last two days it interrupts. After the date it goes silent.", mark: "Drag the date and watch the same item climb." },
    { more: [{ mark: "Someone takes ownership", q: "What else can move the level?", say: "New evidence, like an amendment. Someone taking it on, which makes it quieter for everyone else. Or a change of plan, like a supplier who is leaving.\n\nThe level is worked out again each time. It is never set once and left on." }],
      row: "Why does the level go in steps?", at: "Why the climb", ask: "Should I tell you why the level goes in steps?", say: "If it jumped from a hint to an interruption, the reader would feel ambushed: this was quiet yesterday, why now?\n\nThe steps let people see it coming. Each one also carries its reason, like \u201c4 days left\u201d.", mark: "The steps let the reader see it coming." },
    { more: [{ mark: "Five levels is the right number", q: "Which parts are not proven?", say: "The five levels, the day limits, the four source marks and the seven inputs. The table marks each one as a proposal.\n\nHe also writes that a list which reorders itself could easily be worse than a fixed one, if it moves too often." },
        { mark: "Ancker et al.", q: "Which studies does he use?", say: "Ancker (2017) on hospital alerts: with too many, people respond less to each one. Mark, Gudith and Klocke (2008): interruptions raise stress, even when the work gets done.\n\nAnd Cowan (2010): people hold three to five things in working memory." },
        { q: "Are the seven inputs tested?", say: "No. They are argued from two invented cases and one phone call, and the table says exactly that.\n\nIn a first test he would write down why the AI and a reviewer disagree. He says those reasons would be more useful than his seven guesses.", mark: "Argued from two invented cases and one phone call." }],
      row: "What does the evidence table show?", at: "What has and has not", ask: "Should I explain the evidence table?", say: "What is backed by research and what is not. The problem is: published studies, like one on hospital alerts, support it.\n\nThe solution is still a proposal. The five levels, the day limits and the source marks are Amrit\u2019s own, and nobody has tested them yet.", mark: "the solution is still a proposal" },
    { more: [{ mark: "Until something like that has been run", q: "Has the five-level idea been tested?", say: "No. He describes what a first test would look like: six contract reviewers use the usual version, and six use his.\n\nUntil something like that is done, he wants the rules read as a starting position, not a finding." }],
      row: "What is the third measure?", at: "What a first test", ask: "Should I explain the third measure in the test?", say: "If people can say afterwards why the system recommended what it did.\n\nThe other two are how long they take to act, and if they act correctly. He says the third matters most, because it shows if the \u201cwhy\u201d really reached them.", mark: "The third measure is the one that matters most" },
    { more: [{ q: "Is the contract data real?", say: "No, it is all invented.\n\nSensitivity is a personal project, separate from any employer\u2019s product work.", mark: "The contract data throughout is invented." }],
      row: "When should the AI stay quiet?", at: "The moment decides", ask: "Should I tell you when I stay quiet?", say: "Most of the time. Amrit writes that the right answer is usually nothing at all.\n\nHe is as careful about his own idea. The page on its limits is longer than the page on its claims, and he thinks that is right at this stage.", mark: "Most of the time, the right answer is nothing at all." }
  ],
  "sketchbook.html": [
    { more: [{ q: "Are these real screens?", say: "They are design files, not screenshots of the live product. The company names are placeholders.\n\nHe calls them the small screens behind the big case studies. Those are on the Work page.", mark: "Design files, not screenshots of the live product." },
        { mark: "a panel explains the match and shows its evidence", q: "How does it show why the AI matched something?", say: "A panel explains the match and shows its evidence. That is board 02.\n\nIf a company can\u2019t be matched, the person gets two ways forward. And before it runs with gaps, it warns." },
        { mark: "Type a task in plain words.", q: "What is on the first board?", say: "You type a task in plain words, and the answer shows the passage and page it came from.\n\nWhen the AI rewrites a clause, there are four choices: regenerate, discard, accept and refine." },
        { q: "Who confirms the company groups?", say: "A reviewer. The AI groups spellings of the same company.\n\nThe person checks each group, assigns it, or proposes a new one. Nothing is saved before that.", mark: "A reviewer checks each group, assigns it, or proposes a new one" },
        { q: "What do the small cards show?", say: "Contract value, and what a contract applies to, changes or replaces.\n\nThey also cover the moments in between: thinking, assigning, nothing found.", mark: "Insights from contract value" },
        { q: "How does a date explain itself?", say: "The notice date shows how it was worked out, and every time it moved.\n\nThe contract card next to it does the same for a document: what it sits under, what it governs and what changed.", mark: "A notice date shows how it was worked out and every time it moved." },
        { q: "Who decides where a clause goes?", say: "The person picks the position. The AI suggests the clause category.\n\nOn the same board you can change who reviews a contract, and in which order, by dragging.", mark: "The AI suggests a clause category and the person picks the position." },
        { q: "How do you test a new AI version?", say: "In three steps: pick test data, pick what to score, and run it.\n\nEach saved version keeps its result, so you can compare before switching.", mark: "Three steps: pick test data, pick what to score, run it." },
        { q: "Does the linking agent run by itself?", say: "No. The person chooses that, in plain words, while creating the project.\n\nFilters, profiles and stakeholders sit around that choice.", mark: "choose, in plain words, whether the linking agent should run" },
        { q: "What comes after signing in?", say: "A profile menu, a pipeline setting, and an answer with the page it was referenced from.", mark: "A sign-in screen, a profile menu, a pipeline setting" },
        { q: "How does sharing work?", say: "One list covers people inside and outside the company.\n\nThe same board shows how to pick columns, how accuracy is shown as a level, and how people hear that a long job is done.", mark: "Share with people inside and outside the company from one list." },
        { q: "Which everyday controls are here?", say: "File upload, a people picker, filter chips, a bulk bar, and a view menu.\n\nIn that menu delete is kept apart from the rest. There is a confirm step too.", mark: "a view menu with delete kept apart" },
        { q: "What is on the event page?", say: "A sign-up with the date, a countdown and a price card. It is not from contract software.\n\nNext to it are two cards that are: one for a contract ready to review, one for a finished redline.", mark: "An event sign-up with date, countdown and a price card" },
        { q: "What did he design for the speakers?", say: "Speaker cards and an event poster, with small controls for skipping, marking done and adding tags.", mark: "Speaker cards, an event poster" }],
      row: "What is the Sketchbook?", at: "Sketchbook", mark: "Thirteen boards, each with a short note.", ask: "Should I explain the Sketchbook?", say: "Thirteen boards of small screens, designed between 2023 and 2026. Most are from contract software with AI in it. The last two are from an event page.\n\nThe case studies tell the story. This page shows the parts: a card, a panel, a message, a confirm step. Click a board to see it bigger." }
  ]
};
function autoConfig() {
  visMap = new Map();
  var nodes = d.body.querySelectorAll(HEADSEL + ',p,ul,ol,li'), heads = [], cur = null, i, e, t;
  for (i = 0; i < nodes.length; i++) {
    e = nodes[i];
    if (isHead(e)) { if (!readable(e)) continue; t = (e.getAttribute('aria-label') || words(e) || tx(e)).replace(/\s+/g, ' ').trim(); if (t.length >= 3) { cur = { el: e, text: t, paras: [], list: null, lvl: /^H/.test(e.tagName) ? +e.tagName.charAt(1) : 2 }; heads.push(cur); } continue; }
    if (!cur) continue;
    if (e.tagName === 'UL' || e.tagName === 'OL') { if (!cur.list && !cur.paras.length && e.children.length >= 2 && readable(e) && !e.closest('li')) cur.list = e; continue; }
    if (e.querySelector('p,li') || !readable(e)) continue;
    /* only running prose is quoted: it ends like a sentence, and is not a row of labels, a diagram step or a link */
    var f = flat(e); t = f.str.trim();
    if (f.glued || t.length < 40 || !/[.!?:]["\u201d\u2019)]?$/.test(t) || /[\u2190-\u21ff\u2197]/.test(t)) continue;
    /* it belongs to the nearest heading before it that shares its block */
    var own = null, lv, hi;
    for (lv = 1; lv <= 3 && !own; lv++) for (hi = heads.length - 1; hi >= Math.max(0, heads.length - 10) && !own; hi--) {
      var box = heads[hi].el; for (var up = 0; up < lv && box; up++) box = box.parentElement;
      if (box && box !== d.body && box.contains(e)) own = heads[hi];
    }
    if (own && own.paras.length < 3) own.paras.push(e);
  }
  heads = heads.filter(function (h) { return h.paras.length > 0 || h.list; });
  /* headings that sit side by side (a row of cards) are one place */
  var places = [], last = null;
  heads.forEach(function (h) {
    var r = h.el.getBoundingClientRect();
    if (last && Math.abs(r.top - last.top) < 8 && r.left > last.left + 20) { last.group.push(h); return; }
    last = { top: r.top, left: r.left, group: [h] }; places.push(last);
  });
  /* the written answers, matched to the headings in page order. A small heading without one belongs to the part before it */
  var deep = DEEP[(w.location.pathname.split('/').pop() || 'index.html').replace(/^([^.]+)$/, '$1.html')], from = 0;
  if (deep) places = places.filter(function (pl, ix) {
    for (var q = from; q < deep.length; q++) if (pl.group[0].text.replace(/\s+/g, ' ').replace(/'/g, '\u2019').trim().indexOf(deep[q].at) === 0) { pl.deep = deep[q]; from = q + 1; return true; }
    return ix === 0;
  });
  places.forEach(function (pl, ix) {
    var key = 's' + ix, nxt = places[ix + 1], steps = [], first = pl.group[0];
    SEC[key] = { el: first.el, start: startOf(first.el), next: nxt ? nxt.group[0].el : null, name: shortOf(first.text, 28), title: shortOf(first.text, 64), main: first.lvl <= 2 || pl.group.length > 1 };
    ORDER.push(key);
    if (pl.deep && pl.deep.more) MORE[key] = pl.deep.more;
    if (pl.deep) { steps.push(pl.deep); if (pl.deep.then) steps.push({ row: pl.deep.thenRow, ask: pl.deep.thenAsk, say: 'Opening it.', go: pl.deep.then }); }
    else pl.group.forEach(function (h, gi) {
      var about = askAbout(shortOf(h.text, 64));
      /* a list whose rows carry a line of text each is still read as a list */
      var inList = h.list && h.paras.length && h.paras.every(function (pe) { return h.list.contains(pe); });
      if (h.paras.length && !inList) chunksOf(h.paras, pl.group.length > 1 ? 1 : 3).forEach(function (q, k) { steps.push(quoteStep(k === 0 ? about : 'Should I go on?', q)); });
      else steps.push(listStep(about, h.list));
    });
    STEPS[key] = steps;
  });
  var md = d.querySelector('meta[name="description"]'); AUTO.desc = md ? (md.getAttribute('content') || '').replace(/\s+/g, ' ').trim() : '';
  return ORDER.length > 0;
}
/* the page's own email link, read when asked so it is never written into this script */
function mailLink() {
  var as = d.querySelectorAll('a[href^="mailto:"],a[href*="email-protection"]');
  for (var i = 0; i < as.length; i++) { var r = as[i].getBoundingClientRect(), t = tx(as[i]); if ((r.width || r.height) && /@/.test(t) && !/\[email/.test(t)) return as[i]; }
  return null;
}
function sayHere(text, range, target) {
  clearTimeout(T.say); clearTimeout(T.fade); clearMark(); ledUntil = Date.now() + 6000;
  if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  set({ ask: null, pinned: true, open: true, small: false });
  var tries = 0;
  later('say', function arrive() {
    /* wait until the page has brought the words onto the screen (a long way down can take a moment) */
    if (target && tries < 14) { var r = target.getBoundingClientRect(), vh = VH(); if (r.top < 40 || r.bottom > vh - 40) { tries += 1; if (tries === 9) target.scrollIntoView({ behavior: 'auto', block: 'center' }); later('say', arrive, 250); return; } }
    if (range) setMark(range, '*'); syncNow(); type(text, 'answer');
  }, target ? (reduce ? 80 : 900) : 0);
}
/* leaving for another page: Curio says where it is going, then goes */
function go(url, label) { clearMark(); set({ ask: null, pinned: true }); type('Opening ' + label + '.', 'answer'); later('go', function () { leaving(); w.location.href = url; }, reduce ? 300 : 1300); }
/* a note left for the next page: the visitor is moving inside the site, not arriving */
function leaving() { try { w.sessionStorage.setItem('curioNav', String(Date.now())); } catch (e) {} }
function arrived() {
  var nav = '', fresh = false, ref = '';
  try { var en = w.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null; nav = en ? en.type : ''; } catch (e) {}
  try { fresh = Date.now() - (+w.sessionStorage.getItem('curioNav') || 0) < 20000; w.sessionStorage.removeItem('curioNav'); } catch (e) {}
  try { ref = d.referrer ? new URL(d.referrer).origin : ''; } catch (e) {}
  if (nav === 'reload') return true;
  if (nav === 'back_forward' || fresh) return false;
  return ref !== w.location.origin;
}
var asked = {}, heard = {}, curRows = null, curHead = '', curPages = 1;
/* the home page's questions, each place in an order that makes sense: what it is, then more about it, then where to go next */
var SEQ = {"top": ["Who is Amrit?", "Where has he worked?", "What job is he looking for?", "How did Amrit get into product design?", "How does Amrit work?", "Where is Amrit based?", "Show me his work"], "tree": ["What happens if I click the tree?", "How many birds have I set free?", "Who drew the tree?"], "work": ["What does he do at Sirion?", "Did people keep using his design?", "What is Sirion?", "What did he do at Airtel?", "Has his work won anything?", "Which projects can I read about?", "Open the Work page"], "writing": ["What does he write about?", "What is Sensitivity?", "Where does he publish?", "What is the newest essay?", "Show me his latest essays"], "talks": ["What was his talk?", "What did the talk idea do?", "Did his talk idea ship?", "Show me the concept video", "What is Curiocast?", "Take me to Curiocast", "Where did he give the talk?"], "side projects": ["What is Curiofinds?", "How does Curiofinds work?", "Who is Curiofinds for?", "How does Curiofinds keep its cards true?", "Open the Curiofinds story", "What was Zhero Denim?", "What does the name Zhero mean?", "What happened to Zhero Denim?"], "film": ["What does this picture show?", "Play the short film", "What questions does the film ask?", "Where do the film\u2019s questions lead?"], "essays": ["What are these essays about?", "What is the newest essay?", "Open the newest essay", "Where does he publish?", "What is Sensitivity?"], "curiocast": ["What is Curiocast?", "Play the first episode", "Open all the Curiocast episodes"], "contact": ["How do I reach Amrit?", "Open his r\u00e9sum\u00e9", "Where else is Amrit online?", "What job is he looking for?", "Where is Amrit based?"]};
var ABOUT = {"top": "Amrit", "tree": "the tree", "work": "his work", "writing": "his writing", "talks": "his talks", "side projects": "his side projects", "film": "the film", "essays": "his latest essays", "curiocast": "Curiocast", "contact": "reaching Amrit"};
var SAME = {"Why a dropdown for the filters?": "Why did he group the filters?", "Why did he group the filters?": "Why a dropdown for the filters?", "What did he learn about measuring?": "What did the team not measure?", "What did the team not measure?": "What did he learn about measuring?", "What are these essays about?": "What does he write about?", "What does he write about?": "What are these essays about?"};
function hear(label) { heard[label] = true; if (SAME[label]) heard[SAME[label]] = true; }
function labelOf(st) { return st.row || asMine(st.ask); }
function poolKey(ctx) { return ctx === 'essays' ? 'writing' : ctx; }
/* on the project pages the visitor can go deeper into the place they are at. In order, and never one they have had */
function deeper(ctx, skip) {
  if (HOME || !ctx) return null;
  var p = MORE[ctx] || [], n = skip || 0, from = hlRange ? firstLine(hlRange) : null;
  if (from && spots && !n) { var nx = null, ny = 1e9; spots.forEach(function (x) { if (x.sec !== ctx || asked[x.key] || !x.rg) return; var l = firstLine(x.rg); if (l && l.top >= from.top - 4 && l.top < ny) { ny = l.top; nx = x; } }); if (nx) return { item: nx.item, key: nx.key }; }
  var was = lastAsked.sec === ctx ? lastAsked : { i: -1, tab: null };
  for (var j = 0; j < p.length; j++) if (!asked[ctx + ':' + j] && !heard[p[j].q] && (was.tab !== null && tabOf(p[j]) !== null ? tabOf(p[j]) > was.tab : j > was.i) && n-- <= 0) return { item: p[j], key: ctx + ':' + j };
  return null;
}
var ptRows = null, turned = 0, twoFrom = 1e9, twoTried = '';
function askMore(ctx, m) {
  var it = m.item, text = it.say, range = null;
  asked[m.key] = true; hear(it.q); unfold(it); lastAsked = { sec: m.sec || ctx, i: +String(m.key).split(':').pop(), tab: tabOf(it) };
  if (HOME && m.sec) ctx = m.sec;
  if (ctx) { var pg = {}; for (var pk in S.prog) pg[pk] = S.prog[pk]; pg[ctx] = (pg[ctx] || 0) + 1; S.prog = pg; }
  if (it.dyn) { var r = DYN[it.dyn](); text = r.say; range = r.range || null; }
  else if (it.mark || it.link) range = markFor(m.sec || ctx, it);
  if (it.open) { var a = d.querySelector(it.open); if (a) w.open(a.href, '_blank', 'noopener'); }
  var at = range && !HOME ? secOf(range) || m.sec || ctx : ctx;
  /* Curio is pointing at the words, so it does not also need to say where they are */
  var note = (range && !HOME) || !it.from ? '' : (HOME || /page$|study$/.test(it.from) ? 'From ' + (/^the /.test(it.from) ? '' : 'the ') + it.from + '.' : 'From \u201c' + it.from + '\u201d.');
  planLen = text.length > 60 ? text.length : 0; planText = text; planIt = it; planMore = ahead(at) ? 46 : 0;
  function say() { nextIt = it; type(text, 'answer', note); }
  clearTimeout(T.say); hold = false; if (ctx) offered[ctx] = true; if (at) offered[at] = true;
  going(it.q);
  later('okT', function () {
    function tell() { if (range) setMark(range, at); else clearMark(); lead(range, function (there) { if (!there && !HOME && at !== S.ctx) note = 'From \u201c' + SEC[at].title + '\u201d.'; arrive(at, there, say); }); }
    if (HOME || !range) visit(m.sec || ctx, tell); else tell();
  }, reduce ? 0 : human(480));
}
/* take the page to a part of it, then go on. Nothing to do when the visitor is already there */
function visit(sec, cb) {
  var host = sec && sec !== S.ctx ? secEl(sec) : null; if (!host) { cb(); return; }
  clearMark(); jumping = true; S.declined[sec] = false; offered[sec] = true;
  glide(function () { return host.getBoundingClientRect(); }, HOME ? Math.max(70, (VH() - host.getBoundingClientRect().height) / 2) : VH() * 0.3, function (there) { jumping = false; if (!there) { vanish('soft'); return; } syncNow(sec); cb(); });
}
/* Curio's question turned into the visitor's: "Should I tell you how it works?" -> "Tell me how it works" */
function asMine(q) {
  var m = q.match(/^(\u201c.*\u201d) Should I tell you about this part\?$/); if (m) return 'Tell me about ' + m[1];
  m = q.match(/^Should I (.*)\?$/); if (!m) return q;
  var t = m[1].replace(/^(tell|show|take|help|give|read) you\b/, '$1 me'); return t.charAt(0).toUpperCase() + t.slice(1);
}
/* ---------- the list ----------
   One card, one subject. First the place the visitor is at, in order. "More questions" goes on to the next part of the page, then the next.
   The parts above come after those, and general questions about Amrit last. A question they have had never comes back. */
function askable(sec, here) {
  var out = [], base = poolKey(sec), own = STEPS[sec] || [], late = [];
  own.forEach(function (st, i) {
    var label = labelOf(st); if (st.had || heard[label]) return;
    /* opening or playing something belongs to the place itself */
    if (!here && (st.go || st.scrollTo || st.act)) return;
    var x = { label: label, sec: sec, nav: !!(st.go || st.scrollTo || st.act), fn: function () { engaged(); hear(label); going(label); later('okT', function () { var rg = HOME ? null : markFor(sec, st); if (rg) run(sec, st, ''); else visit(sec, function () { run(sec, st, ''); }); }, reduce ? 0 : human(480)); } };
    /* the one they have just passed over goes to the end */
    if (here && (st.ask === passed || (i === 0 && S.declined[sec]))) late.push(x); else out.push(x);
  });
  (MORE[base] || []).forEach(function (it, j) {
    var key = base + ':' + j; if (asked[key] || heard[it.q]) return;
    if (it.when && (it.when === 'flown') !== (birdCount().n > 0)) return;
    if (!here && it.open) return;
    out.push({ label: it.q, sec: sec, key: key, fn: function () { engaged(); askMore(S.ctx, { item: it, key: key, sec: sec }); } });
  });
  if (HOME) { var seq = SEQ[sec] || [], at = function (x) { var i = seq.indexOf(x.label); return i < 0 ? 99 : i; }; out.sort(function (p, q) { return at(p) - at(q); }); }
  else if (spots) {
    /* project pages: in reading order, starting from the line the visitor is at */
    var line = here ? (hlRange && firstLine(hlRange) ? firstLine(hlRange).top : 60) : -1e9, top = {};
    spots.forEach(function (x) { var l = x.rg ? firstLine(x.rg) : null; if (l) top[x.key] = l.top; });
    out.forEach(function (x, i) { x.o = i; x.r = x.nav ? 1e9 : !x.key ? -1e9 : top[x.key] == null ? 1e8 : top[x.key] >= line - 4 ? top[x.key] : 1e7 + top[x.key]; });
    out.sort(function (p, q) { return p.r - q.r || p.o - q.o; });
  }
  return out.concat(late);
}
/* what is always useful, for the end of the list on the project pages. On the home page these are places of their own */
function general() {
  if (HOME) return [];
  var st = [];
  if (AUTO.desc && !heard['What is this page about?']) st.push({ label: 'What is this page about?', fn: function () { hear('What is this page about?'); clearMark(); set({ ask: null, pinned: true }); type(AUTO.desc, 'answer'); } });
  st.push({ label: 'Who is Amrit?', fn: function () { go('index.html#curio=top', 'the home page'); } });
  st.push({ label: 'How do I reach Amrit?', fn: function () { var a = mailLink(); if (!a) { go('index.html#curio=contact', 'the home page'); return; } var rg = d.createRange(); rg.selectNodeContents(a); sayHere('Email ' + tx(a) + '.', rg, a); } });
  return st;
}
/* the short version of a project or a page: three lines, always the same shape */
var SUMS = {"work.html": [{"at": 1, "name": "Search", "rows": [["Problem", "Contracts are linked. Finding the text doesn\u2019t tell you which term applies."], ["What he did", "With a co-designer, he made results follow the question: a deal, a document or a chart."], ["Now", "Partly live in AskSirion."]]}, {"at": 5, "name": "Auto Extraction", "rows": [["Problem", "The AI gave an answer. The reviewer had to hunt for the words behind it."], ["What he did", "He led the design. One click opens the sentence a value came from."], ["Now", "Live. Month-four retention: 5% in one group, 23% in a later one."]]}, {"at": 9, "name": "Reach", "rows": [["Question", "If I accept this edit, what else changes?"], ["What he did", "He designed it and built the prototype. It flags the other clauses an edit would break."], ["Now", "A concept. Not in the product yet."]]}, {"at": 10, "name": "Sensitivity", "rows": [["Question", "Does it need me now, or can it wait?"], ["Idea", "Rank findings by what is at stake. Then stay quiet, hint or interrupt."], ["Now", "A concept. Seven people tried an early prototype."]]}, {"at": 11, "name": "his Airtel work", "rows": [["Problem", "One issue alone was driving over four million calls."], ["What he did", "He redesigned help around what people were most likely calling about."], ["Result", "Calls down 9%. Daily engagement up 15%."]]}, {"at": 12, "name": null, "rows": null}], "search.html": [{"at": 0, "name": "Search", "rows": [["Problem", "Contracts are linked. Finding the text doesn\u2019t tell you which term applies."], ["What he did", "With the team, he made results follow the question. If it is unclear, the AI asks first."], ["Now", "Partly live. More is being built."]]}], "auto-extraction.html": [{"at": 0, "name": "Auto Extraction", "rows": [["Problem", "The AI gave an answer. The reviewer had to hunt for the words behind it."], ["What he did", "He led the design. One click opens a value and its source."], ["Now", "Live. Month-four retention: 5% in one group, 23% in a later one. A signal, not proof."]]}], "sensitivity-scroll.html": [{"at": 0, "name": "Sensitivity", "rows": [["Problem", "An AI can find hundreds of things. Not all of them need you now."], ["Idea", "Read the situation first. Then stay quiet, interrupt, ask or adapt."], ["Now", "A concept. Seven people tried a small prototype."]]}], "sensitivity-paper.html": [{"at": 0, "name": "this paper", "rows": [["Question", "When should an AI speak, and when should it stay quiet?"], ["Idea", "Read the situation first. Then use one of five levels, from Nothing to Interrupt."], ["Now", "A design paper, not a study."]]}], "curiofinds-story.html": [{"at": 0, "name": "Curiofinds", "rows": [["What it is", "Short idea cards for designers and product people. AI writes them, code checks them."], ["What he did", "He designed it, wrote its rules, and built it with Claude, ChatGPT and Codex."], ["Now", "Live, but not launched widely yet."]]}], "zhero.html": [{"at": 0, "name": "Zhero", "rows": [["What it was", "Unisex bags in denim and leather, made in India."], ["What he did", "He co-founded it and owned the creative side."], ["Time", "February 2017 to October 2018."]]}], "about.html": [{"at": 0, "name": "Amrit", "rows": [["Now", "He designs AI products for legal teams at Sirion."], ["Before", "Lee Cooper, his own bag brand, and Airtel."], ["Next", "Open to Lead and Staff roles."]]}], "sketchbook.html": [{"at": 0, "name": "the Sketchbook", "rows": [["What it is", "Thirteen design boards from contract software with AI, 2023 to 2026."], ["What it shows", "The small parts behind the case studies: a card, a panel, a message."], ["Note", "Design files, not screenshots of the live product."]]}]};
function pageName() { return (w.location.pathname.split('/').pop() || 'index.html').replace(/^([^.]+)$/, '$1.html'); }
function sumFor(ctx) {
  var l = SUMS[pageName()], i = ORDER.indexOf(ctx), x = null; if (HOME || !l || i < 0) return null;
  l.forEach(function (q) { if (q.at <= i) x = q; }); if (!x || !x.name) return null;
  var label = 'Summary of ' + x.name; return heard[label] ? null : { label: label, first: x.at === i, fn: function () { tellSum(x, label); } };
}
function tellSum(x, label) {
  engaged(); hear(label); ptRows = null; clearMark(); going(label);
  later('okT', function () {
    sumEl.textContent = ''; x.rows.forEach(function (r) { var g = el('div'); g.appendChild(el('dt', null, r[0])); g.appendChild(el('dd', null, r[1])); sumEl.appendChild(g); });
    function tall(cw) { var nar = cw < 290; return x.rows.reduce(function (t, r) { return t + (nar ? 8 : 26) + Math.ceil((r[1].length + (nar ? r[0].length + 2 : 0)) * 7.2 / (cw - 38)) * (nar ? 19 : 20); }, 0); }
    planText = ''; planLen = 24; planMore = tall(Math.min(S.cw, 280)); syncNow(); planMore = tall(S.cw) - 46;
    later('say', function () { type(x.name.charAt(0).toUpperCase() + x.name.slice(1) + ' in short', 'sum'); }, reduce ? 0 : S.flying ? Math.min(760, S.fly * 0.8) : 160);
  }, reduce ? 0 : human(480));
}
/* the cards, in order. Three questions on each; four when that saves a card with one */
function cards() {
  var ctx = S.ctx, at = Math.max(0, ORDER.indexOf(ctx)), out = [], seen = {};
  function fresh(list) { return list.filter(function (x) { if (seen[x.label]) return false; seen[x.label] = true; return true; }); }
  function deal(head, list, three) { for (var i = 0; i < list.length;) { var n = out.length >= twoFrom ? 2 : list.length - i === 4 && !three ? 4 : 3; out.push({ head: head, rows: list.slice(i, i + n) }); i += n; } }
  if (ctx) { var mine = fresh(askable(ctx, true)), sm = sumFor(ctx); if (sm) mine.splice(sm.first ? 0 : Math.min(2, twoFrom < 1e8 ? 1 : 2, mine.length), 0, sm); var pw = SEC[ctx] && SEC[ctx].el ? peekIn(SEC[ctx].el) : null; if (pw) mine.unshift({ label: 'Open the ' + peekName(pw) + 'sneak peek', fn: openPeek(pw) }); if (!tour && at === 0 && walkNext(ctx)) mine.splice(Math.min(1, mine.length), 0, { label: 'Walk me through this page', fn: walkOn }); deal(HOME ? 'About ' + ABOUT[ctx] : 'About this part', mine, !!sm); }
  var below = ORDER.slice(ctx ? at + 1 : 0), above = ctx ? ORDER.slice(0, at) : [];
  if (HOME) {
    below.forEach(function (k) { var l = fresh(askable(k, false)).slice(0, 3); if (l.length) out.push({ head: 'Next, ' + ABOUT[k], rows: l }); });
    above.reverse().forEach(function (k) { var l = fresh(askable(k, false)).slice(0, 3); if (l.length) out.push({ head: 'Earlier, ' + ABOUT[k], rows: l }); });
  } else {
    [['Next on this page', below], ['Earlier on this page', above]].forEach(function (g) { var l = []; g[1].forEach(function (k) { l = l.concat(fresh(askable(k, false))); }); deal(g[0], l); });
    var wy = way(); if (wy) deal(wy.say === 'Where to next?' ? wy.say : wy.head, fresh(wy.rows.filter(function (r) { return r[0] !== 'How do I reach Amrit?'; }).map(function (r) { return { label: r[0], fn: r[1] }; })));
    deal('About Amrit', general());
  }
  return out;
}
function freshRows() {
  if (ptRows && !turned) { curPages = 2; curHead = ptRows.head; curRows = ptRows.rows; return; }
  ptRows = null;
  var c = cards(), p = c.length ? c[turned % c.length] : { head: 'You have asked everything here', rows: [] };
  curPages = c.length; curHead = p.head; curRows = p.rows.map(function (x) { return [x.label, x.fn]; });
}
var rowsKey = '';
function render() {
  if (!mounted) return;
  var vw = VW(), vh = VH(), ready = S.phase === 'ready', crn = corner();
  var cmp = compact(), size = cmp ? 50 : ((S.small || crn) ? 64 : 80);
  root.classList.toggle('curio-compact', cmp); root.style.setProperty('--lift', S.lift + 'px');
  /* Curio. On phones and tablets the stylesheet pins it to the corner, so it stays put while the browser's bars come and go */
  btn.style.left = cmp ? '' : px(S.x, 'x'); btn.style.top = cmp ? '' : px(S.y, 'y');
  var glide = (S.fly / 1000) + 's cubic-bezier(.45,.05,.2,1)';
  btn.style.transition = cmp ? '' : (S.flying ? 'left ' + glide + ', top ' + glide + ', opacity .3s ease' : 'opacity .3s ease');
  btn.style.cursor = cmp ? 'pointer' : (S.dragging ? 'grabbing' : 'grab');
  btn.style.opacity = S.away || (!placed && walking()) ? '0' : '1'; btn.style.pointerEvents = S.away ? 'none' : 'auto'; btn.tabIndex = S.away ? -1 : 0;
  btn.setAttribute('aria-expanded', S.open ? 'true' : 'false');
  bob.className = 'curio-body' + ((S.dragging || S.flying) ? '' : ' curio-bob') + (S.think ? ' curio-think' : '') + (size === 64 ? ' curio-sm' : '');
  btn.classList.toggle('curio-watch', !!(HOME && playing() && !cmp && !S.open)); btn.classList.toggle('curio-watch-right', S.side === 'left');
  img.style.width = size + 'px';
  shade.className = 'curio-shade' + ((S.dragging || S.flying) ? '' : ' curio-shade-bob'); shade.style.width = Math.round(size * 0.54) + 'px';
  /* the label */
  var showH = !S.open && !S.small && !S.dragging;
  hintEl.style.display = showH ? '' : 'none'; hintEl.textContent = S.hintText;
  hintEl.style.opacity = S.hint ? '1' : '0'; hintEl.style.pointerEvents = S.hint ? 'auto' : 'none';
  var qLab = !cmp && !!S.near && S.hintText === S.near.item.q, hw = 64;
  var fading = !S.hint && !cmp && !!hintFit && hintFit === S.hintText;
  if (!fading) hintEl.classList.toggle('curio-hint-q', qLab); if (!fading) hintEl.classList.toggle('curio-hint-wide', qLab && (S.near.key === 'tip' || !!S.near.tell));
  if (qLab && showH && hintFit !== S.hintText) { hintEl.style.width = ''; var hrg = d.createRange(), wide = 0; hrg.selectNodeContents(hintEl); lineRects(hrg).forEach(function (r) { wide = Math.max(wide, r.right - r.left); }); if (wide) { hintEl.style.width = Math.ceil(wide / cal.k + 26) + 'px'; hintFit = S.hintText; } }
  else if (!qLab && hintFit && !fading) { hintEl.style.width = ''; hintFit = ''; }
  if (qLab) hw = hintEl.getBoundingClientRect().width;
  btn.setAttribute('aria-label', qLab && S.hint ? 'Curio. ' + S.hintText : 'Curio, Amrit\u2019s agent. Press to ask it about this page.');
  if (!fading) hintEl.style.maxWidth = qLab && /l$/.test(S.hintPos || '') ? Math.max(104, Math.min(150, (vw - S.x) / cal.k - 34)) + 'px' : '';
  if (!fading) hintEl.setAttribute('data-pos', S.hintPos && S.hint ? S.hintPos : crn || (!S.beside && S.side === 'right' && S.x + 96 + hw > vw) || (S.side === 'left' && S.x < hw + 8) ? (crn ? 'corner' : 'top') : ((S.side === 'right' || S.beside) ? 'right' : 'left'));
  /* the card */
  /* what Curio opens by itself arrives slowly; what the visitor opens is there at once */
  if (S.open && card.hidden) { card.classList.toggle('curio-slow', S.nudge || S.auto); openY = w.scrollY; }
  card.hidden = !S.open || S.away;
  if (S.open && !S.away) {
    whereSub.textContent = (S.topic !== 'intro' && !(ptRows && ptRows.way && !turned && S.topic === 'prompt') && S.ctx && SEC[S.ctx] && SEC[S.ctx].name) ? ' \u00b7 ' + SEC[S.ctx].name : '';
    var hasText = !!S.typed || S.phase === 'typing';
    textP.style.display = hasText ? '' : 'none'; putAnswer(textSpan, S.typed || '', S.topic === 'answer' ? curIt : null); var lk = !!textSpan.querySelector('a'); if (lk) textSpan.removeAttribute('aria-hidden'); else textSpan.setAttribute('aria-hidden', 'true'); srSpan.hidden = lk && S.phase === 'ready'; caret.style.display = S.phase === 'typing' ? '' : 'none';
    noteP.style.display = (ready && S.note) ? '' : 'none'; putNote(S.note);
    if (S.phase !== 'typing') { var srT = (S.typed || '') + (S.note ? ' ' + S.note : '') + (S.ask ? ' ' + S.ask : ''); if (srSpan.textContent !== srT) srSpan.textContent = srT; }
    expEl.style.display = (S.topic === 'exp' && ready) ? '' : 'none'; sumEl.style.display = (S.topic === 'sum' && ready) ? '' : 'none';
    var showOffer = ready && !!S.ask, told = ready && !S.ask && !S.auto && (S.topic === 'answer' || S.topic === 'exp' || S.topic === 'sum'), showRows = ready && !S.ask && !S.auto && !told && S.topic !== 'going', leavingNow = /^(Opening|Playing)\b/.test(S.typed);
    offer.style.opacity = S.think ? '.45' : '1';
    askP.style.display = showOffer ? '' : 'none'; askP.textContent = S.ask || '';
    offer.style.display = showOffer || (told && !leavingNow) ? '' : 'none'; offer.classList.toggle('curio-told', told);
    var dq = told && !leavingNow && (S.topic !== 'sum' || tour) ? ahead(S.ctx) : null; deepRow.style.display = dq ? '' : 'none'; if (dq) deepTx.textContent = dq.q;
    okBtn.style.display = noBtn.style.display = told ? 'none' : ''; moreBtn.textContent = told ? 'Want to know more?' : 'Something else';
    backBtn.style.display = told && goBack && !tour ? '' : 'none'; textP.classList.toggle('curio-going', S.topic === 'going');
    rowsWrap.style.display = showRows ? '' : 'none';
    if (showRows) {
      if (!curRows) freshRows();
      var rows = curRows, key = curHead + '|' + rows.map(function (r) { return r[0]; }).join('|'); turnBtn.style.display = curPages > 1 ? '' : 'none';
      if (key !== rowsKey) {
        rowsKey = key; rowsEl.textContent = '';
        rows.forEach(function (r) { var b = el('button', 'curio-row'); b.type = 'button'; b.appendChild(el('span', null, r[0])); var arrow = el('span', null, '\u2192'); arrow.setAttribute('aria-hidden', 'true'); b.appendChild(arrow); b.addEventListener('click', r[1]); rowsEl.appendChild(b); });
      }
    }
    card.style.opacity = S.crossing ? '0' : '1'; card.style.pointerEvents = S.crossing ? 'none' : 'auto';
    if (cmp) { card.style.left = card.style.top = card.style.width = card.style.transition = scrollEl.style.maxHeight = ''; return; }
    /* where the card goes: beside Curio in the margin, never on the page's text or pictures if any clear spot exists */
    var cw = Math.min(S.dragging ? 300 : S.cw, vw - 16); card.style.width = (cw / cal.k) + 'px'; card.classList.toggle('curio-narrow', cw < 290); card.classList.toggle('curio-tight', cw <= 256);
    if (!HOME) scrollEl.style.maxHeight = (Math.max(230, Math.min(430, vh - 230)) / cal.k) + 'px';
    var ch = card.getBoundingClientRect().height || 120, plan = ch;
    if (S.phase === 'typing') {
      putAnswer(textSpan, S.full, S.topic === 'answer' ? curIt : null); plan = card.getBoundingClientRect().height || ch; putAnswer(textSpan, S.typed || '', S.topic === 'answer' ? curIt : null);
      if (!S.auto) plan += 46 + planMore;
    }
    /* places to try, best first. Each is [x, edge, kind]: kind 0 = the card's top sits at edge, kind 1 = its bottom does */
    var low = S.y > vh * 0.5, rightSide = (S.side === 'right' || S.beside), cands = [], xs, es, a, c2;
    if (S.dragging) { xs = [S.x + 396 <= vw - 12 ? S.x + 96 : S.x - 308]; es = low ? [[S.y + 94, 1], [S.y - 6, 0]] : [[S.y - 6, 0], [S.y + 94, 1]]; }
    else if (S.layout === 'side') { xs = [rightSide !== !!S.inward ? S.x + 96 : S.x - cw - 8]; es = low ? [[S.y + 94, 1], [S.y - 6, 0]] : [[S.y - 6, 0], [S.y + 94, 1]]; }
    else if (S.layout === 'stack') { xs = rightSide ? [S.x, vw - cw - 8] : [S.x + 88 - cw, 8]; es = low ? [[S.y - 8, 1], [S.y + 96, 0]] : [[S.y + 96, 0], [S.y - 8, 1]]; }
    else { xs = [vw - cw - 8]; es = [[S.y + 16, 1]]; }
    for (a = 0; a < xs.length; a++) for (c2 = 0; c2 < es.length; c2++) cands.push([Math.min(Math.max(8, xs[a]), Math.max(8, vw - cw - 8)), es[c2][0], es[c2][1]]);
    var pick = null, c, top;
    for (c = 0; c < cands.length && !pick; c++) { top = cands[c][2] ? cands[c][1] - plan : cands[c][1]; if (top >= 8 && top + plan <= vh - 8 && (S.dragging || free(boxAt(cands[c][0], top, cw, plan)))) pick = cands[c]; }
    if (!pick) { var lo = Infinity, wv; for (c = 0; c < cands.length; c++) { top = cands[c][2] ? cands[c][1] - plan : cands[c][1]; if (top < 8 || top + plan > vh - 8) continue; wv = weigh(boxAt(cands[c][0], top, cw, plan)); if (wv < lo) { lo = wv; pick = cands[c]; } } }
    if (!pick) pick = cands[0];
    var x = pick[0], y = pick[2] ? pick[1] - ch : pick[1];
    y = Math.min(Math.max(8, y), Math.max(8, vh - ch - 8));
    card.style.left = px(x, 'x'); card.style.top = px(y, 'y');
    if (showRows && !HOME && !cmp && !S.dragging && curRows.length > 2 && twoFrom > 1e8 && twoTried !== rowsKey) {
      var was3 = textUnder(boxAt(x, y, cw, ch));
      if (was3 > 300) {
        twoTried = rowsKey; twoFrom = turned = turned % Math.max(1, curPages); freshRows(); S.typed = curHead; render();
        var r2 = card.getBoundingClientRect(); if (textUnder(r2) > was3 * 0.5) { twoFrom = 1e9; freshRows(); S.typed = curHead; render(); }
        return;
      }
    }
    card.style.transition = (S.crossing || reduce) ? 'none' : (S.flying ? 'left ' + glide + ', top ' + glide + ', opacity .25s ease' : 'opacity .25s ease');
  }
}

/* ---------- events ---------- */
function onMove(e) {
  if (!drag || compact()) return;
  if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 4) drag.moved = true;
  if (!drag.moved) return;
  var vw = VW(), vh = VH();
  set({ x: Math.min(Math.max(8, e.clientX - drag.dx), vw - 96), y: Math.min(Math.max(8, e.clientY - drag.dy), vh - 96), dragging: true, flying: false, hint: false });
}
function onUp() {
  if (!drag) return;
  var moved = drag.moved; drag = null;
  if (!moved) { set({ dragging: false }); toggle(); return; }
  /* a drag picks Curio's home side */
  var col = colRect(), cx = S.x + 44, side = col && cx < (col.left + col.right) / 2 ? 'left' : 'right';
  set({ dragging: false, side: side, home: side, homeY: S.y }, function () { sync(); });
}
function onScroll(e) {
  if (e && e.target && e.target.nodeType === 1 && e.target.closest && e.target.closest('#curio-root')) return;
  idleFrom = Date.now(); boxesCache = null;
  if (hlRange && !nativeHL) drawMark();
  if (S.think && !S.open) unthink();
  var now = lastScroll = Date.now(); if (S.open && led()) openY = w.scrollY; if (FOLLOW && !ptr.out && ptr.y !== null && !ptr.roll) { ptr.roll = true; ptr.rx = ptr.x; ptr.ry = ptr.y; }
  if (compact() && S.open) { if (led()) openY = w.scrollY; else if (Math.abs(w.scrollY - openY) > 120) vanish('quick'); }
  /* on wide screens what is open stays while they scroll, as a person would keep to what they were saying. It goes only once it has been lying over the page for a while */
  else if (S.open && !led() && !helloOn() && !onCard() && now - lastLook > 200) {
    var cr = card.getBoundingClientRect(); lastLook = now;
    if (cr.width && !free({ left: cr.left + 6, top: cr.top + 6, right: cr.right - 6, bottom: cr.bottom - 6 })) { overFor += Math.min(400, now - overAt); if (overFor > OVER) { overFor = 0; vanish('soft'); } } else overFor = 0;
    overAt = now;
  }
  /* come over only when they have settled. If Curio is standing on something, it steps aside first */
  later('scroll', function () {
    if (compact()) { sync(); return; }
    if (!S.open && !S.small && !corner() && !S.away && !S.edge && !free(boxAt(S.x - 6, S.y - 10, 100, 104))) { syncNow(); return; }
    later('scroll', settle, human(SETTLE) - 380);
  }, 380);
}
/* the pointer is on the card and in use. One left lying there while the page scrolls does not count */
function onCard() { return hov.c && Date.now() - hovAt < 2200; }
/* the visitor has stopped somewhere else. What Curio was saying gets the time it takes to read, but not for long; then the card goes, and a beat later Curio walks over */
function settle() {
  var now = Date.now();
  if (S.open && !led() && !helloOn() && !compact() && (placeNow().best !== S.ctx || (!HOME && Math.abs(w.scrollY - openY) > VH() * 1.05))) {
    if (S.phase === 'typing' || S.think || onCard() || (now < readUntil && now - lastScroll < 3000)) { later('scroll', settle, 250); return; }
    vanish('soft'); later('scroll', function () { sync(); }, human(480)); return;
  }
  sync();
}
/* at rest, with nothing open, the label says that Curio can be asked. It steps aside while Curio flies or thinks */
function restLabel(now) {
  if (FOLLOW && !compact() && ptr.y !== null) { walkLabel(now); return; }
  var idle = now - idleFrom, ready = !S.flying && idle > 450 && now - lastEnd > (lastSlow ? 2300 : 500) && now - introAt > 900, coming = canOffer(S.ctx) && !compact(), want = ready && !coming;
  if (tipEnd) { if (now < tipEnd && S.hint && S.hintText === TIP && !S.flying) return; tipEnd = 0; if (S.near && S.near.key === 'tip') S.near = null; if (S.hint) set({ hint: false }); return; }
  if (S.hint && S.hintText !== 'Ask me' && !onLabel()) return;
  if (want && !S.hint && tipDue(now)) {
    S.near = { item: { q: TIP }, key: 'tip' }; S.hintPos = null; showHint(TIP, true);
    if (S.hint && S.hintText === TIP) { tipSaid = true; tipEnd = now + 9000; nearLook = w.scrollY; try { w.sessionStorage.setItem('curioTip', String((+w.sessionStorage.getItem('curioTip') || 0) + 1)); } catch (e) {} return; }
    S.near = null; tipFrom = now; lastEnd = lastEnd || 0;
  }
  if (want && !S.hint) {
    var n = nearAsk(S.ctx), tag = n ? n.key + '@' + Math.round(w.scrollY) : '';
    if (n && tag !== nearTag) { nearTag = tag; sync(); if (S.flying) return; }
    nearLook = w.scrollY; S.near = n; S.hintPos = null;
    if (FOLLOW && !HOME && !compact() && ptr.y === null) { var n1 = pick(null); if (n1) { S.near = { item: { q: n1.q }, key: 'walk', sec: n1.sec, fn: n1.fn }; showHint(n1.q, true); return; } }
    if (n) showHint(n.item.q, true); else showHint();
  }
  /* they have moved on a little: the label follows the paragraph, not the other way round */
  else if (S.hint && want && idle > 1000 && w.scrollY !== nearLook) { nearLook = w.scrollY; var n2 = nearAsk(S.ctx); if ((n2 ? n2.key : '') !== (onLabel() ? S.near.key : '')) set({ hint: false }); }
  else if (S.hint && !want && (S.flying || coming || idle > 450)) set({ hint: false });
}
/* a small jump when the birds go. Not on every click, or it would look nervous */
var hopAt = 0;
function hop() {
  var now = Date.now(); if (reduce || compact() || S.open || S.away || now - hopAt < 1800) return;
  hopAt = now; later('hop', function () { btn.classList.add('curio-hop'); later('hop', function () { btn.classList.remove('curio-hop'); }, 760); }, 260);
}
/* ---------- two rounds ----------
   The visitor circles something twice with their own cursor. That is a clear sign, and nobody does it by accident while reading:
   resting, moving along a line, shaking the mouse or passing through are all ignored. As the second round begins the ink shows, so they can see it was noticed; when it closes, that is the question. */
var BLOCKS = 'figure,p,li,h1,h2,h3,h4,td,th,dt,dd,blockquote,figcaption,img,video,canvas,svg';
var cir = { path: [], ink: null, on: null, look: 0, rest: 0 };
/* what lies inside the loop: the block most of which is in it */
function ptInside(l) {
  var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; l.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  var best = null, top = 0, r0 = { left: x0, right: x1, top: y0, bottom: y1 };
  Array.prototype.forEach.call(d.body.querySelectorAll(BLOCKS), function (e) { if (root.contains(e) || inBar(e)) return; if (e.closest('figure') && e.tagName !== 'FIGURE') return; if (e.querySelector('p,li')) return; var r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return; var o = over(r0, r), sc = o * (o / (r.width * r.height)); if (sc > top) { top = sc; best = e; } });
  return { el: best, y: (y0 + y1) / 2 };
}
/* every answer Curio has, with where its words are */
var ptAll = null;
function ptItems() {
  if (ptAll) return ptAll; ptAll = [];
  ORDER.forEach(function (k) {
    (STEPS[k] || []).forEach(function (st) { if (st.go || st.act || st.scrollTo || st.open) return; ptAll.push({ sec: k, st: st, q: labelOf(st), rg: markFor(k, st) }); });
    if (HOME && k === 'essays') return;
    (MORE[k] || []).forEach(function (it, j) { if (it.open || it.when) return; ptAll.push({ sec: k, it: it, key: k + ':' + j, q: it.q, rg: markFor(k, it) }); });
  });
  return ptAll;
}
/* the answer whose own words are in the part they pointed at. Else the nearest one in the same section, if it is close. Else nothing, and Curio says so */
function ptFind(b, y, all) {
  var r = b.getBoundingClientRect(), sec = null, i, it, l, own = [], near = [];
  if (HOME) ORDER.forEach(function (k) { var e = boxEl(k); if (e && e.contains(b)) sec = k; });
  else ORDER.forEach(function (k) { var e = SEC[k].el; if (e === b || b.contains(e) || e.contains(b) || (e.compareDocumentPosition(b) & 4)) sec = k; });
  ptItems().forEach(function (it) {
    if (!it.rg) { if (it.sec === sec) near.push([600, it]); return; }
    l = firstLine(it.rg); if (!l) return; var n = it.rg.commonAncestorContainer;
    if (b.contains(n) || n.contains(b) && it.rg.intersectsNode(b)) own.push([Math.abs((l.top + l.bottom) / 2 - y), it]);
    else if (it.sec === sec) near.push([l.bottom < r.top ? r.top - l.bottom : l.top > r.bottom ? l.top - r.bottom : 0, it]);
  });
  function sort(a) { a.sort(function (p, q) { return p[0] - q[0]; }); return a[0]; }
  /* the whole paragraph: its main answer. A few words of it: the answer nearest to those words */
  if (own.length && all) { own.forEach(function (q, i) { q[0] = (q[1].st ? 0 : 1000) + i; }); }
  if (own.length) return { how: 'own', it: sort(own)[1], sec: sec, n: own.length };
  var ex = explainOf(b); if (ex) return { how: 'part', say: ex, sec: sec };
  var nr = sort(near); if (nr && nr[0] < 620) return { how: 'near', it: nr[1], all: near.filter(function (q) { return q[0] < 620 && !heard[q[1].q]; }).slice(0, 3).map(function (q) { return q[1]; }), sec: sec, far: Math.round(nr[0]) };
  return { how: 'none', sec: sec };
}

/* what a paragraph says, in plain words, for the paragraphs that no question is about */
var PARTS = {"about.html": [["Composition is not decoration", "Layout decides what people see first and what can wait. A nice idea still has to survive being made."], ["I sit with the people", "He starts with the people who do the work, and writes down his guess before he draws anything."], ["Change the solution", "After a test he fixes the design itself, not the way it is presented. Then he goes again."], ["Nov 2018", "Senior UI designer at Great Place to Study, for about nine months."], ["Jun 2013", "The earliest job here: graphic and product design at Lee Cooper, for almost four years."]], "auto-extraction.html": [["The interface showed the answers", "The old screen gave the answer but not the proof. Finding it was left to the reviewer."], ["The existing screen had a contract", "The old screen put the contract and the AI\u2019s answers side by side. Some things were shown twice, with technical scores on top."], ["Take a termination date", "A date alone is not enough. It could be the end date or the notice date, and another clause could change it."], ["Reviewers relied on", "For a reviewer, the contract is the proof. Every value is checked against it."], ["The old interface didn't", "The reviewer had to connect each value to its source. The scores made sense to the AI team, not for a legal decision."], ["My first thought was to remove", "Reviewers were already reading the contract, so he first tried to do without the separate list."], ["I highlighted extracted values", "The first try: mark the values inside the contract, so nobody has to look somewhere else to find them."], ["I tried showing more details", "The second try: a small card on hover. It was good for checking one value."], ["I moved the field labels", "The third try: the field names sit in the margin and stay visible. Clicking one opens its review card."], ["Now reviewers could see where", "The whole check happens in one place: find the value, read the source, decide."], ["One value at a time worked", "Going one by one is good for a careful review. It is not good for a quick look at everything."], ["I had made that approach", "He did this on purpose, so the reviewer could focus on one value and its proof. People doing a careful review were fine with it."], ["Some participants, though", "Some people first wanted to see everything the AI had found. Going one by one got in their way."], ["A contract might contain 128", "Reviewing one contract can take several visits. The progress view shows what is done and what is left."], ["It was a useful lesson", "The design he wanted was not fully possible yet, so he had to match it to what the technology could do then."], ["What if the AI found the wrong", "The AI can pick the wrong value, or link it to the wrong place. So Accept alone was not enough."], ["These were smaller decisions", "Filters and shapes are small things, but people use this screen again and again."], ["But we did have retention data", "In the earlier group 5.0% still came back in month four. In the later group 23.1% did."], ["Month-four retention, earlier", "This is the earlier group: 860 users, from September 2023 to June 2024."], ["Percentage points between", "The gap between the two groups is 18.1 points. The AI improved in that time too, so it does not prove the design did it."], ["This project taught me", "The next lines are what he still uses from this project."]], "curiofinds-story.html": [["Illustrative positioning", "This chart is his own view of the market. It is not measured data."], ["Subjective estimates made", "These scores are his own guesses, from before writing was added to Curiofinds."], ["\u201c\u0905\u0930\u0947", "This is the reaction he wants from every card: \u201cI never thought of that.\u201d"], ["Start with designers", "The first people he wants are designers, design learners and people curious about research."], ["Post from my own LinkedIn", "He will post as himself, not from an empty brand page, one find at a time."], ["Newsletter later", "A newsletter comes later, once good cards keep coming at a steady pace."], ["Curiocast carries the same", "Curiocast is the audio version: one short idea per episode, in English and Hinglish."], ["The source is one tap away", "You can always open the article behind a card, at the exact passage when the browser allows it."], ["Surprise comes from the source", "A title can be interesting, but it can\u2019t say more than the article does."], ["One card, one idea", "Each card holds a single idea, clear in about three seconds."], ["01 Find sources", "The first steps: find sources, read and check them, then pick the best article."], ["13 \u00b7 A budget", "The last part keeps the cost in check and handles failures on every paid step."], ["30\u201331 Oct", "At the end of October he put quality before the number of cards. The checker\u2019s score became advice."], ["4\u20136 Nov", "In early November he split the work into four jobs: finding, writing, checking and linking."], ["3\u20134 Dec", "In early December it watched 192 sources, read whole articles and checked quotes more strictly."], ["My job is to say", "He says exactly what the product should do, then checks the result."], ["One board tracks", "All the work sits on one board. By early December the code changes had reached number 417."], ["The walkthrough goes from", "The film goes through the live site: the feed, a card, boards, Ask Curio, and writing your own idea."]], "search.html": [["In Sirion, people search across", "The people here search thousands of company contracts, for suppliers, promises, deadlines and risks."], ["The hard part is that contracts", "One supplier can have many contracts, and a later one can change an earlier one."], ["Finding the right text is one thing", "It is not enough to find the words. You also need to know which contract they are in, and how it links to the others."], ["Search could find the right text", "Search gave a list of documents. When a supplier has many linked contracts, a list doesn\u2019t show the full picture."], ["Take the breach-notice policy", "The same example again: suppliers must report a data breach within 24 hours. Which contracts don\u2019t meet that?"], ["The search might find different", "Different documents can give different deadlines. Someone still has to work out which one counts."], ["That made us look beyond", "So the team looked past just listing the documents that match."], ["Contract information sits in five", "An answer can sit at five levels, from the supplier down to one paragraph. Search has to pick one."], ["Counterparty is the supplier", "Three words to know: a counterparty is the supplier, a deal is all their contracts, a clause is one paragraph."], ["The question was whether every", "Should every search show its results in the same order? That was the question."], ["Needs a deal-level answer", "This question needs one answer for the whole deal, with all its linked contracts counted in."], ["With engineering, we defined", "With engineering, he sorted common questions into types and set how search should answer each type."], ["Instead of forcing every query", "Search changes to fit the question: what level to show, which columns, and which proof."], ["This took the design work beyond", "So the work was more than how results look. It became patterns the AI can use again."], ["My contribution", "His part was how search should behave for the person using it, worked out with the team."], ["The structure of the answer should", "The answer should follow what the person is trying to do, not how the data is stored."], ["The next validation would check", "What to test next: can people finish a search correctly, notice when it understood them wrong, and find the proof?"], ["Another problem was how", "The next problem: did search understand what the person meant?"], ["But more importantly, suggesting", "Suggesting a next question doesn\u2019t help when the first one can mean different things."], ["But how does the system know", "Search has to know when a question is clear enough. He wanted a rule for that, not a guess."], ["I proposed a simple confidence", "His idea was a quick check of how sure the system is. \u201cContract value\u201d is the example, because it can mean several things."], ["Several meanings remain", "Here search should ask, because a wrong guess could change the answer a lot."], ["The idea wasn't to ask", "Search asks only when it matters. When the question is clear, it just goes ahead."], ["This connects to the next phase", "Being built next: the history of a clause, checks against company policy, and columns the AI fills in."], ["Another part of the work was", "People often used advanced filters to narrow the list. This part joins filters and search."], ["We explored different versions", "Filters can read like a normal sentence. Click one part of it and you can change it."], ["We wanted the interface to explain", "People should see the difference and correct it without starting again."], ["That distinction matters", "A result should make the situation clearer, not create a new misunderstanding."]], "sensitivity-paper.html": [["In the full paper", "These links go to parts of the full paper that say more."], ["A way for an agent to work out", "The AI should work out how much a finding matters to you, and take only that much of your attention."], ["This paper takes one idea", "The paper covers where the idea came from, what is new in it, how it would work, and where it breaks."], ["Your wife calls at two", "The same call means something different at 2 p.m. and at 3 a.m."], ["Nothing on the phone changed", "The phone shows the same thing both times. You read the situation around it, without adding it up."], ["Agents are now in the position", "An AI is like the phone here. It knows what it found, not what is going on around you. It still has to choose: speak now, leave a note, or stay quiet."], ["It is 20 May", "The example: overnight an AI read 640 agreements, and by morning it had 200 conclusions."], ["Each dot below", "Every dot is one conclusion. Change the view and watch where each one goes."], ["There is a catch", "The cost of missing something is often not in the contract. It depends on who is reading and what is about to happen."], ["The next screens take", "What comes next: where the problem came from, how an AI reads a situation, and how that shows on the page."], ["The trouble is the", "People want a reason before they act, but reasons take space and push urgent things down. So he asks what this person needs today."], ["The three axes that follow", "How much attention, where it goes and where it came from all start with one thing: the cost of missing this moment."], ["The finding and its evidence", "The things an AI should look at first: the proof, the state of the work, what is about to happen, the cost of missing it, who owns it, if it can be undone, and what it doesn\u2019t know."], ["The output of this judgment", "The AI doesn\u2019t end with a yes or a no. It ends with a reason: this matters to this person, today, because of that payment."], ["A worked example", "An invented example. At 9 a.m. the contract says pay in 60 days. At 11 a.m. a signed change turns up: 45 days. What should the AI do?"], ["The next invoice on this", "The first case: the next invoice is three months away and nobody is working on it."], ["The agent updates the term", "So the AI updates the record quietly and leaves a mark for whoever opens the contract next."], ["Now the same finding sits", "The second case: a wrong payment goes out in an hour. Now the AI interrupts the person who owns it."], ["The level sets a ceiling", "The level says how loud the AI may be. It doesn\u2019t say what that has to look like."], ["Confidence sets the wording", "How sure the AI is decides how it speaks, \u201cis\u201d or \u201cappears to be\u201d, and if it may act alone or must ask."], ["Move the two sliders", "Move the sliders and watch the same line change."], ["There is a second kind of", "The AI can be sure it read the contract right, and still be wrong about whether this is the moment to say it."], ["Three ways this fails", "It fails in three ways: the decision was never written down, the AI guesses wrongly what you are doing, or you already know."], ["The thresholds", "The day counts are a first guess and need testing. The shape should stay: slow at first, steep at the end, then quiet."], ["This is a design paper", "This is a design idea, not a research study, and he says so."], ["A fourth measure", "When the AI and a person disagree on how much something matters, write down why. Those reasons show what the AI was missing."], ["The size of the claim", "He doesn\u2019t claim the whole idea is new. The claim is seven design decisions that can each be tested."], ["Software that does the work", "Software that works for you owes you two things: the answer, and an easy way to check it."], ["None of it is finished", "The idea is still early. The list of limits is longer than the list of claims, and he thinks that is right."], ["That was the story", "This is the end of the short story. The full paper goes further."]], "sensitivity-scroll.html": [["The same information can mean", "When you hear something can change what it means to you."], ["Your wife calls at 2", "In the afternoon, the call can wait."], ["But if she calls at 3", "The same call at 3 in the morning feels urgent."], ["We make these judgments", "People do this all the time. His question is if an AI can do it too."], ["Imagine opening the tool", "This is the starting problem: 200 findings waiting in one morning."], ["Showing only the top five", "Important and urgent are different. One finding can wait three months, another has fifteen minutes."], ["Today's payment to Acme", "The contract changed from 60 days to 45, but today\u2019s payment still uses 60."], ["These aren't just four ways", "They are four things the AI can do, not four looks for the same alert."], ["But there's a catch", "Asking takes time. With fifteen minutes left, waiting for a reply can be worse than interrupting."], ["I initially thought more context", "More information doesn\u2019t fix it. The AI can know 99 things and still miss the one that matters."], ["The agent needs to be clear", "When you say \u201cWe\u2019re already on it\u201d, the AI learns something it didn\u2019t know. So correcting it should be easy."], ["These examples helped me", "He brought the problem down to four questions."], ["\u21ba When a person responds", "Your answer helps the AI with its next decision."], ["Together, these shape", "The four questions decide if the AI stays quiet, shows something, asks or interrupts."], ["I built a small clickable", "He tested one change in three situations: payment at noon, in three weeks, and with no date. People chose what the AI should do."], ["I expected the urgent payment", "Two results came out as he expected. The one with no payment date did not."], ["Nobody wanted the AI asking", "People couldn\u2019t answer the question. Only Finance knew the date."], ["Let people return later", "A quiet message needed a \u201cRemind me later\u201d button."], ["Decision 3", "Who owns the decision matters as much as how urgent it is."], ["I had designed for missing", "He had planned for missing information, but not for who could give it."], ["What's different now", "AI can now find hundreds of things by itself. That doesn\u2019t tell anyone what to do about them."], ["The agent may know a payment", "The AI sees what is in the contract. It may not see what people have already done or decided."], ["How can an agent decide", "This is the question he leaves open."]], "work.html": [["The projects below are", "Everything here is from Sirion, except Curiofinds, his side project."], ["Read a clause as it stands", "This is Lineage. It shows a clause as it is today, with every change marked by date and source."], ["GPGreat Place", "Senior UI designer at Great Place to Study, for about nine months."], ["LCLee Cooper", "Graphic and product design at Lee Cooper, for almost four years."]], "zhero.html": [["Price:", "They were confident about bags under \u20b92,000. Above \u20b93,000 was a guess they wanted to test."], ["Strategy:", "They sold the story along with the bag, so every bag carried the story of denim."], ["Gild Lotus and Gild Bract", "Two sling bags you can wear across the body or carry by hand. Bract\u2019s print shows tiny leaves falling."], ["Ulo", "A small backpack for a tablet and stationery, for anyone."]]};
function explainOf(b) { var l = PARTS[pageName()]; if (!l) return null; var t = words(b).replace(/\s+/g, ' ').replace(/[\u2018\u2019]/g, "'"); for (var i = 0; i < l.length; i++) if (t.indexOf(l[i][0]) === 0) return l[i][1]; return null; }
/* the path since point i. A round has three things a straight move, a zigzag or a shaken mouse does not: it turns around its own middle, it stays away from that middle, and it bends all the way round instead of turning back */
function cirMeasure(a, i) {
  var n = a.length - i, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, j, p, P2 = 2 * Math.PI; if (n < 10) return null;
  for (j = i; j < a.length; j++) { p = a[j]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  var wd = x1 - x0, ht = y1 - y0, ms = a[a.length - 1][2] - a[i][2]; if (wd < 60 || ht < 22 || wd > 1100 || ht > 620) return { ms: ms };
  var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sx = wd / 2, sy = ht / 2, turn = 0, back = 0, area = 0, mid = 0, bend = 0, hs = null, t0 = null, X, Y, bx = 0, by = 0, ds = [];
  function diff(u, v) { var k = u - v; if (k > Math.PI) k -= P2; if (k < -Math.PI) k += P2; return k; }
  for (j = i; j < a.length; j++) {
    X = (a[j][0] - cx) / sx; Y = (a[j][1] - cy) / sy; if (X * X + Y * Y < 0.16) mid += 1;
    var t = Math.atan2(Y, X); if (t0 !== null) { var k = diff(t, t0); turn += k; ds.push(k); area += (bx * Y - X * by) / 2; } t0 = t; bx = X; by = Y;
    /* the direction of travel, over a few points so that a shaky hand does not count */
    if (j - i >= 4 && (j - i) % 2 === 0) { var h = Math.atan2((a[j][1] - a[j - 4][1]) / sy, (a[j][0] - a[j - 4][0]) / sx); if (hs !== null) bend += diff(h, hs); hs = h; }
  }
  var way = turn < 0 ? -1 : 1; ds.forEach(function (q) { if (q * way < 0) back += Math.abs(q); });
  return { turns: Math.abs(turn) / P2, fill: Math.abs(area) / 4, back: back / P2, mid: mid / n, bend: bend * way / P2, shut: Math.sqrt(Math.pow((a[a.length - 1][0] - a[i][0]) / sx, 2) + Math.pow((a[a.length - 1][1] - a[i][1]) / sy, 2)), wd: wd, ht: ht, ms: ms };
}
/* the best run of the path that ends now */
function cirFind(a, turns, fill) {
  for (var i = a.length - 10, st = Math.max(2, Math.round(a.length / 36)); i >= 0; i -= st) {
    var m = cirMeasure(a, i); if (!m) continue; if (m.ms > 7600) break;
    if (m.turns >= turns && m.fill >= fill && m.back < 0.2 && m.mid < 0.07 && m.bend > turns * 0.78 && m.bend < m.turns + 0.7 && m.ms < 3500 * Math.max(1, turns) && m.ms > 280 * turns && m.wd > 0) { m.from = i; return m; }
  }
  return null;
}
function cirTint(b) {
  if (cir.on === b) return; cir.on = b; if (w.CSS && CSS.highlights) CSS.highlights.delete('curio-point'); if (!b || !w.Highlight) return;
  if (!/^(FIGURE|IMG|VIDEO|CANVAS|svg)$/.test(b.tagName)) { var rg = d.createRange(); rg.selectNodeContents(b); CSS.highlights.set('curio-point', new Highlight(rg)); }
}
function cirInk(from) {
  if (cir.ink) return; calibrate(); var cv = el('canvas', 'curio-ink'), vw = VW(), vh = VH(), dpr = Math.min(2, w.devicePixelRatio || 1);
  cv.width = vw * dpr; cv.height = vh * dpr; cv.style.left = px(0, 'x'); cv.style.top = px(0, 'y'); cv.style.width = (vw / cal.k) + 'px'; cv.style.height = (vh / cal.k) + 'px'; root.appendChild(cv);
  cir.ink = { cv: cv, g: cv.getContext('2d'), dpr: dpr, pts: cir.path.slice(from) }; cirDraw();
}
function cirDraw() {
  var k = cir.ink; if (!k) return; var g = k.g, a = k.pts, i; g.setTransform(k.dpr, 0, 0, k.dpr, 0, 0); g.clearRect(0, 0, k.cv.width, k.cv.height); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(226,137,28,.85)'; g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(a[0][0], a[0][1]); for (i = 1; i < a.length - 1; i++) g.quadraticCurveTo(a[i][0], a[i][1], (a[i][0] + a[i + 1][0]) / 2, (a[i][1] + a[i + 1][1]) / 2); g.stroke();
}
function cirClear(keepTint) { var k = cir.ink; cir.ink = null; cir.path = []; clearTimeout(cir.rest); if (k) { k.cv.style.opacity = '0'; setTimeout(function () { k.cv.remove(); }, 500); } if (!keepTint) cirTint(null); }
function cirMove(e) {
  if (e.pointerType !== 'mouse' || !mounted || compact() || drag || off()) return;
  /* selecting text, or using Curio's card: not a sign. Passing over Curio itself in the middle of a round is fine */
  if (e.buttons || card.contains(e.target) || overlayOpen()) { if (cir.path.length) cirClear(); return; }
  var now = Date.now(), a = cir.path, z = a[a.length - 1]; if (cir.done && now < cir.done) return;
  if (z && now - z[2] > 420) { cirClear(); a = cir.path; z = null; }
  if (z && Math.abs(e.clientX - z[0]) + Math.abs(e.clientY - z[1]) < 7) return;
  z = [e.clientX, e.clientY, now]; a.push(z); while (a.length && now - a[0][2] > 8000) a.shift(); if (a.length > 360) a.splice(0, a.length - 360);
  if (cir.ink) { cir.ink.pts.push(z); cirDraw(); }
  clearTimeout(cir.rest); cir.rest = setTimeout(cirClear, 700);
  if (now - cir.look < 45) return; cir.look = now;
  var two = cirFind(a, 1.8, 0.95), one = two || cir.ink ? null : cirFind(a, 1.2, 0.6);
  if (two) { var f = ptInside(a.slice(two.from)); if (f.el) { cirTint(f.el); cirAsk(f.el, f.y, two.ht); } else cirClear(); return; }
  if (one && !cir.ink) { var g1 = ptInside(a.slice(one.from)); if (g1.el) { var fr = one.from, m1; while (fr < a.length - 12 && (m1 = cirMeasure(a, fr + 1)) && m1.turns >= 1.02) fr += 1; cirInk(fr); cirTint(g1.el); } }
}
/* asked about a part: Curio thinks, walks over and explains it, as it always does */
var partUsed = false;
function askPart(b, y, wait, all) {
  var f = ptFind(b, y, all); partUsed = true; engaged();
  clearTimeout(T.scroll); clearTimeout(T.hintIn); if (S.open) vanish('quick'); stopSmoke(); set({ hint: false, think: true });
  setTimeout(function () {
    cirClear();
    function give(it) { ptRows = null; if (it.it) askMore(S.ctx, { item: it.it, key: it.key, sec: it.sec }); else { hear(it.q); going(it.q); later('okT', function () { if (it.rg || !HOME) run(it.sec, it.st, ''); else visit(it.sec, function () { run(it.sec, it.st, ''); }); }, human(480)); } }
    if (f.how === 'own') { give(f.it); return; }
    if (f.sec && f.sec !== S.ctx) syncNow(f.sec);
    if (f.how === 'part') {
      var rg = d.createRange(); rg.selectNodeContents(b); ptRows = null; lastAsked = { sec: f.sec, i: -1, tab: null }; if (f.sec) offered[f.sec] = true; going('What does this part say?'); planLen = f.say.length > 60 ? f.say.length : 0; planText = f.say; planIt = null; planMore = ahead(f.sec) ? 46 : 0;
      later('okT', function () { setMark(rg, f.sec, null, true); lead(rg, function (there) { arrive(f.sec, there, function () { type(f.say, 'answer'); }); }); }, reduce ? 0 : human(480)); return;
    }
    /* honest: nothing about exactly this part, only about what is near it */
    var rows = (f.all || []).map(function (it) { return [it.q, function () { engaged(); give(it); }]; }), sm = sumFor(f.sec); if (sm) rows.push([sm.label, sm.fn]);
    if (!rows.length) { type('I have nothing on this part yet.', 'answer', ''); return; }
    ptRows = { head: 'I have nothing on exactly this. Close to it:', rows: rows };
    turned = 0; if (f.sec) offered[f.sec] = true; freshRows(); set({ open: true, small: false, hint: false, nudge: false, think: false, ask: null, typed: curHead, note: '', topic: 'prompt', phase: 'ready', pinned: true, auto: false }); fadeIn(STAY_ANSWER);
  }, reduce ? 0 : wait);
}
function cirAsk(b, y, ht) { cir.done = Date.now() + 1600; clearTimeout(cir.rest); askPart(b, y, 620, ht > b.getBoundingClientRect().height * 0.6); }
/* selecting text is often only for copying. So Curio does not speak: it comes beside the words and its label asks. One press explains them */
var SELQ = 'Explain this?', sel = { on: null, y: 0 };
function selDrop() { if (!sel.on) return; sel.on = null; if (S.near && S.near.key === 'sel') S.near = null; if (S.hintText === SELQ) set({ hint: false }); }
function selLook() {
  var g = w.getSelection ? w.getSelection() : null; if (!g || g.isCollapsed || !g.rangeCount || g.toString().trim().length < 12) { selDrop(); return; }
  var rg = g.getRangeAt(0), n = rg.commonAncestorContainer, e = n.nodeType === 1 ? n : n.parentElement; if (!e || root.contains(e) || e.closest('input,textarea,nav,form')) { selDrop(); return; }
  var best = null, top = 0; Array.prototype.forEach.call(d.body.querySelectorAll('p,li,h1,h2,h3,h4,td,dd,dt,figcaption,blockquote'), function (q) {
    if (!rg.intersectsNode(q) || q.querySelector('p,li') || root.contains(q)) return; var r2 = d.createRange(); r2.selectNodeContents(q);
    if (rg.compareBoundaryPoints(w.Range.START_TO_START, r2) > 0) r2.setStart(rg.startContainer, rg.startOffset); if (rg.compareBoundaryPoints(w.Range.END_TO_END, r2) < 0) r2.setEnd(rg.endContainer, rg.endOffset);
    var k = r2.toString().trim().length; if (k > top) { top = k; best = q; } });
  if (!best) { selDrop(); return; }
  var l = lineRects(rg), r = l[0]; if (!r) return; sel.on = best; sel.all = top > best.textContent.trim().length * 0.6; sel.y = (r.top + l[l.length - 1].bottom) / 2;
  if (S.open) vanish('soft'); if (S.think) unthink(); S.near = null; set({ hint: false }); syncNow();
}
function selLabel() { if (S.flying || S.hint || S.open || Date.now() - lastEnd < 350) return; S.near = { item: { q: SELQ }, key: 'sel' }; S.hintPos = null; showHint(SELQ, true); }
function selAsk() { var b = sel.on, y = sel.y, all = sel.all; selDrop(); try { w.getSelection().removeAllRanges(); } catch (e) {} askPart(b, y, 200, all); }
/* nobody can guess the two rounds. Curio's label says it once on a page, twice in a visit at most, and never to somebody who has done it */
var TIP = 'Circle anything twice, or select it. I\u2019ll explain it.', tipSaid = false, tipEnd = 0, tipFrom = Date.now();
function tipDue(now) {
  if (HOME || tipSaid || partUsed || compact() || coarse || !PARTS[pageName()] || !(lastEnd && Object.keys(heard).length || now - tipFrom > 25000)) return false;
  var n = 0; try { n = +w.sessionStorage.getItem('curioTip') || 0; } catch (e) {} return n < 2;
}
function mount() {
  card.addEventListener('click', function (e) { var a = d.activeElement; if (e.detail && a && card.contains(a)) a.blur(); });
  d.body.appendChild(vpEl); d.body.appendChild(root);
  if (!HOME) {
    calibrate();
    if (!autoConfig()) {
      /* nothing to read yet: try once more when the page has finished loading */
      root.style.display = 'none';
      if (!retried && d.readyState !== 'complete') { retried = true; w.addEventListener('load', function () { root.style.display = ''; mount(); }); }
      return;
    }
    autoCol();
    /* pictures and fonts arriving change where the content ends: measure again */
    d.addEventListener('load', function (e) { if (e.target && /^(IMG|VIDEO|IFRAME)$/i.test(e.target.tagName || '')) later('col2', function again() { if (S.open || drag) { later('col2', again, 1500); return; } var was = AUTO.col; autoCol(); boxesCache = null; if (FOLLOW && AUTO.col && was && Math.abs(AUTO.col.right - was.right) + Math.abs(AUTO.col.left - was.left) > 6) { fol.aimS = -1; onNow.at = ''; } }, 450); }, true);
    w.addEventListener('load', function () { later('col', function () { autoCol(); boxesCache = null; sync(); }, 400); });
  }
  try { been = JSON.parse(w.sessionStorage.getItem('curioBeen') || '[]'); if (been.indexOf(pageName()) < 0) { been.push(pageName()); w.sessionStorage.setItem('curioBeen', JSON.stringify(been)); } } catch (e) { been = [pageName()]; }
  if (FOLLOW) { ptr.out = true; ptr.x = VW() / 2; ptr.y = VH() * readLine; ptr.fy = ptr.y; ptr.still = Date.now(); d.documentElement.addEventListener('mouseleave', ptrOut); }
  mounted = true; mountedAt = bornAt = Date.now(); calibrate(); setTimeout(prepSpots, 1500);
  w.addEventListener('pointermove', cirMove, { passive: true, capture: true }); d.addEventListener('scroll', function () { if (cir.path.length) cirClear(); }, true);
  d.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse' && !compact() && !off() && !root.contains(e.target)) setTimeout(selLook, 20); }, true);
  d.addEventListener('selectionchange', function () { var g = w.getSelection(); if (sel.on && (!g || g.isCollapsed)) selDrop(); });
  btn.addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); drag = { dx: e.clientX - S.x, dy: e.clientY - S.y, sx: e.clientX, sy: e.clientY, moved: false }; });
  btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  btn.addEventListener('pointerenter', function (e) { hoverIn('k', e); }); btn.addEventListener('pointerleave', function (e) { hoverOut('k', e); });
  card.addEventListener('pointerenter', function (e) { hoverIn('c', e); }); card.addEventListener('pointerleave', function (e) { hoverOut('c', e); });
  card.addEventListener('pointermove', function (e) { if (e.movementX || e.movementY) hovAt = Date.now(); });
  closeBtn.addEventListener('click', function () { closeCard(); });
  okBtn.addEventListener('click', ok); noBtn.addEventListener('click', notNow); moreBtn.addEventListener('click', somethingElse); browseBtn.addEventListener('click', browse);
  backBtn.addEventListener('click', function () { var g = goBack; if (!g) return; engaged(); clearMark(); vanish('soft'); glide(function () { return g.el.getBoundingClientRect(); }, g.top, function () { sync(); }); });
  turnBtn.addEventListener('click', function () { turned += 1; freshRows(); set({ typed: curHead }); });
  w.addEventListener('pointermove', onMove); w.addEventListener('pointerup', onUp); w.addEventListener('pointercancel', function () { if (drag) { drag = null; set({ dragging: false }, function () { sync(); }); } });
  d.addEventListener('scroll', onScroll, true);
  w.addEventListener('resize', function () { clearMark(); if (!HOME) autoCol(); onScroll(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.open) { closeCard(); } });
  /* the visitor found the tree themselves: no need to point at it */
  d.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest || !t.closest('.hv-art')) return;
    treeSaid = true; clearTimeout(T.tip); treeClick = Date.now(); idleFrom = treeClick;
    if (S.open && (S.auto || S.nudge) && !S.pinned) vanish('soft');
    if (S.think) unthink();
    if (S.hint) set({ hint: false });
    sync(); hop(); later('play', function () { idleFrom = Date.now(); sync(); }, 7200);
  }, true);
  /* a press anywhere on the page is the visitor doing something: the stillness clock starts again */
  d.addEventListener('pointerdown', function (e) { var t = e.target; if (t && t.closest && !t.closest('#curio-root')) { idleFrom = Date.now(); if (S.think && !S.open) unthink(); } }, true);
  d.addEventListener('keydown', function () { idleFrom = Date.now(); }, true);
  d.addEventListener('click', function () { if (corner()) later('ck', function () { sync(); }, 500); }, true);
  later('s1', function () { sync(); }, 300); later('s2', function () { sync(); }, 1200);
  var seen = false; try { seen = w.sessionStorage.getItem('curioHi') === '1'; } catch (e) {}
  /* Curio greets whoever arrives: a first visit, a typed address, a link from somewhere else, a reload.
     It does not greet again when the visitor only moved between the site's own pages, or came back with the Back button */
  if (seen && arrived()) seen = false;
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (a && a.origin === w.location.origin && a.target !== '_blank' && (a.pathname !== w.location.pathname || a.search !== w.location.search)) leaving();
  }, true);
  var hm = /[#&]curio=([a-z ]+)/.exec(decodeURIComponent(w.location.hash || ''));
  if (HOME && hm && SEC[hm[1]] && !off()) {
    seen = true;
    later('hash', function () { try { w.history.replaceState(null, '', w.location.pathname + w.location.search); } catch (e) {} jump(hm[1], ''); }, 900);
  }
  later('intro', function hello() {
    /* not in a tab nobody is looking at: it begins when they come to it */
    if (d.hidden) { d.addEventListener('visibilitychange', function back() { if (d.hidden) return; d.removeEventListener('visibilitychange', back); later('intro', hello, 700); }); return; }
    /* not while the visitor is still scrolling */
    if (Date.now() - idleFrom < 700) { later('intro', hello, 300); return; }
    introSaid = true; introAt = Date.now(); sync();
    if (S.open || off() || S.away) return;
    try { w.sessionStorage.setItem('curioHi', '1'); } catch (e) {}
    var tour = ''; try { tour = w.sessionStorage.getItem('curioTour') || ''; w.sessionStorage.removeItem('curioTour'); } catch (e) {}
    var st0 = tour && tour === pageName() && seen && !compact() && w.scrollY < 200 ? sumFor(ORDER[0]) : null; if (st0) { st0.fn(); return; }
    if (corner()) showHint(seen ? null : SHORT);
    else if (!seen) type(FULL, 'intro');
    else if (!canOffer(S.ctx) && !(FOLLOW && !compact())) showHint();
  }, 1500);
  if (FOLLOW) { w.addEventListener('pointermove', ptrMove, { passive: true, capture: true }); w.requestAnimationFrame(walkFrame); setTimeout(blink, 2500); }
  /* what Curio does without being asked, once the visitor has settled at a place it has not spoken at: it thinks (the ball glows), then offers one thing.
     At the tree that is the line about the birds; anywhere else, its question for the place */
  setInterval(function () {
    var now = Date.now();
    if (!placed && walking() && now - bornAt > 600) { sync(); if (fol.tx !== null) putDown(); }
    /* a film or a lightbox opening (or closing) on another page: step aside (or come back) straight away */
    if ((!HOME || compact()) && !off()) { var cv = covered() || (compact() && !S.open && phoneLift() < 0); if (cv !== lastCov) { lastCov = cv; sync(); } }
    if (S.open || S.phase === 'typing' || drag || jumping || overlayOpen()) { idleFrom = now; onNow.b = null; return; }
    if (sel.on) { idleFrom = now; if (S.think) unthink(); selLabel(); return; }
    if (off() || !introSaid || S.small || S.away || (corner() && !compact()) || d.hidden) { if (S.think) unthink(); return; }
    if (!HOME && !wayShown && atEnd() && now - lastScroll > 1500 && now - mountedAt > 9000 && now - lastEnd > 4000 && (compact() || now - Math.max(ptr.at, labelAt) > 2200) && !(onLabel() && nearCurio())) {
      if (compact()) { var tw = way(); wayShown = true; if (tw) { S.near = { item: { q: tw.say }, key: 'walk', fn: function () { onward(); } }; showHint(tw.say, true); later('hint', function () { S.near = null; set({ hint: false }); }, 7000); } return; }
      onward(true); return;
    }
    if (FOLLOW && !compact()) { restLabel(now); return; }
    if (HOME && playing() && !compact()) { if (S.think) unthink(); return; }
    if (!S.think && !compact()) restLabel(now);
    if (S.flying || (!S.think && now - landAt < LOOK_AT)) { if (S.think) unthink(); return; }
    if (now - idleFrom < THINK_AT || now - introAt < (compact() ? 6500 : 1500) || !canOffer(S.ctx)) { if (S.think) unthink(); return; }
    if (HOME && S.ctx === 'tree' && !treeSaid && !compact()) {
      if (now - idleFrom < TREE_AT) return;
      var r = treeRect(); if (!r || !r.height) return;
      var vh = VH(), seenH = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (seenH < r.height * 0.7) return;
    }
    if (!S.think) { thinkFrom = now; set({ think: true, hint: false }); if (!compact()) scanOn(S.ctx); return; }
    if (now - thinkFrom < (reduce ? 300 : S.ctx === 'tree' ? 250 : THINK)) return;
    offered[S.ctx] = true;
    /* on a phone the glow is all: it has something here, and waits to be tapped */
    if (compact()) { set({ think: false }); return; }
    /* it would lie over the text here: the label is enough, and a press opens it */
    if (S.cover > 0.16) { set({ think: false }); return; }
    if (HOME && S.ctx === 'tree' && !treeSaid) { treeSaid = true; type(treeTip(), 'tip'); return; }
    nudge(nextStep(S.ctx));
  }, 200);
  render();
}
/* for the test scripts only: nothing on the site sets this */
if (w.__curioTest === true) w.__curioTest = { names: namesIn, S: S, way: way, ahead: ahead, onward: onward, atEnd: atEnd, ptr: ptr, fol: fol, on: onNow, own: ownSpot, near1: nearSpot, SEC: SEC, ORDER: ORDER, STEPS: STEPS, MORE: MORE, far: farSpot, least: leastY, spots: function () { return spots; }, near: nearAsk, find: ptFind, cir: cir, cfind: cirFind, items: ptItems, sel: sel, sum: sumFor, tip: function () { return [tipSaid, tipEnd]; }, cards: function () { return cards().map(function (c) { return c.head + ': ' + c.rows.map(function (r) { return r.label; }).join(' / '); }); }, plan: function () { return [planLen, planMore, tallOf(244)]; }, AUTO: AUTO, col: colRect, mark: function (k, st) { return markFor(k, st); }, boxes: function () { boxesCache = null; return boxes(); } };
if (HOME) { if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount); else mount(); }
else {
  /* other pages are read once they have finished loading (or after 4 seconds, whichever comes first), so nothing is missed */
  var started = false, start = function () { if (started) return; started = true; setTimeout(mount, 120); };
  if (d.readyState === 'complete') start(); else { w.addEventListener('load', start); setTimeout(start, 4000); }
}
})();
