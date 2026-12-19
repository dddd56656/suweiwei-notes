# Python 11｜文件与路径操作（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/11_文件.pdf`（共 37 页，提取文本 15,734 字符）  
> 提取源：[11_文件.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/11_文件.txt)  
> 说明：本文严格按 PDF 页码 `## 第 1 页` ~ `## 第 37 页` 逐页对照。全篇 37 页均含配图/表格排版或运行截图，纯文本提取不含图中图形内容，涉及图示处已如实标注。

---

## 第 1 页

> 原文：文件操作  
> 一个完整的程序一般都包括数据的存储和读取；我们在前面写的程序数据都没有进行实际的存储，因此python解释器执行完数据就消失了。实际开发中，我们经常需要从外部存储介质（硬盘、光盘、U盘等）读取数据，或者将程序产生的数据存储到文件中，实现“持久化”保存。  
> 有基础的同学知道，很多软件系统是将数据存储的数据库中；数据库实际也是基于文件形式存储的，本章我们就学习文件的相关操作。  
> 文本文件和二进制文件  
> 按文件中数据组织形式，我们把文件分为文本文件和二进制文件两大类。  
> 1 文本文件：文本文件存储的是普通“字符”文本，python默认为 unicode 字符集（两个字节表示一个字符，最多可以表示：65536个），可以使用记事本程序打开。  
> 2 二进制文件：

- **精讲**：*技术勘误*：Unicode 并非固定“2 字节 / 65536 字符”——早期 UCS-2 才只有 65536 个码位，现代 Unicode 支持 1,114,112 个码位，Python 3 字符串在内存里会按字符范围自动采用 1/2/4 字节存储（PEP 393），落盘最常用 **UTF-8**。
- **ROS 2 对照**：机器人中的 YAML 参数文件、URDF/Xacro、SDF 世界文件、Launch 文件都是**文本文件**；地图图片 `.pgm`、相机帧 `.png`/`.jpg`、`rosbag2` 数据库 `.db3`/`.mcap` 是**二进制文件**。

---

## 第 2 页

> 原文：二进制文件把数据内容用“字节”进行存储，无法用记事本打开。必须使用专用的软件解码。常见的有：MP4视频文件、MP3音频文件、JPG图片、doc文档等等。  
> 文件操作相关模块概述  
> Python标准库中，如下是文件操作相关的模块，我们会陆续给大家介绍。

- **精讲**：记住本质区别：文本文件按“字符编码”读写（得到 `str`），二进制文件按“原始字节”读写（得到 `bytes`）。模块总表见第 3 页。

---

## 第 3 页

> 原文：文件相关标准库模块表：  
> `io`（文件流 I/O）｜`os`（OS 与文件操作）｜`glob`（通配符找路径）｜`fnmatch`（模式匹配路径）｜`fileinput`（处理多输入文件）｜`filecmp`（文件比较）｜`csv`（CSV 处理）｜`pickle` 和 `cPickle`（序列化/反序列化）｜`xml`（XML 数据处理）｜`bz2`/`gzip`/`zipfile`/`zlib`/`tarfile`（压缩与解压）  
> 创建文件对象 `open()`  
> `open(文件名[,打开方式])`  
> 如果只是文件名，代表在当前目录下的文件。文件名可以录入全路径，比如：`D:\a\b.txt`  
> 为了减少 `\` 的输入，可以使用原始字符串：`r"d:\b.txt"` 示例如下：`f = open(r"d:\b.txt","w")`  
> 打开方式：  
> `r`（读）｜`w`（写，不存在创建、存在**覆盖**）｜`a`（追加，不存在创建、存在末尾追加）｜`b`（二进制，可组合）｜`+`（读写，可组合）

- **精讲**：*Python 3 勘误与补充*：(1) `cPickle` 是 Python 2 模块名，Python 3 中已合并进 `pickle`；(2) Python 3.4+ 处理路径强烈推荐标准库 **`pathlib.Path`**，比字符串拼路径更安全优雅；(3) 小心 **`w` 模式会瞬间清空原文件！** 若想防止误覆盖已有文件，可用独占创建模式 **`x`**。

---

## 第 4 页

> 原文：文本文件对象和二进制文件对象的创建：  
> 1 如果没有增加模式 `b` ，则默认创建的是文本文件对象，处理的基本单元是“字符”。  
> 2 如果是二进制模式 `b` ，则创建的是二进制文件对象，处理的基本单元是“字节”。  
> 文本文件的写入  
> 基本的文件写入操作：1 创建文件对象 → 2 写入数据 → 3 关闭文件对象  
> 【操作】文本写入操作简单测试  
> 或者使用with上下文管理：  
> 执行结果：

```python
f = open(r"a.txt","a")
s = "itbaizhan\nsxt\n"
f.write(s)
f.close()
```

```python
with open(r"a.txt","a") as f:
    s = "itbaizhan\nsxt\n"
    f.write(s)
```

- **精讲**：**一律优先第二种 `with open(...) as f:` 写法**，且日常养成加上 `encoding="utf-8"` 的习惯（见第 8–9 页）。*注：原页“执行结果”处为文件打开截图。*

---

## 第 5 页

> 原文：实时效果反馈  
> 1. 如下关于文件操作的代码，空白处填写的代码是：  
> A with file  
> B with s  
> C With f  
> D with f  
> 答案 1=>D  
> 常用编码介绍  
> 在操作文本文件时，经常会操作中文，这时候就经常会碰到乱码问题。为了让大家有能力解决中文乱码问题，这里简单介绍一下各种编码之间的关系。  
> 常用编码之间的关系如下：

```python
____ open(r"a.txt","a") as f:
    s = "itbaizhan\nsxt\n"
    ___.write(s)
```

- **精讲**：*注：本页底部“常用编码之间的关系如下”配有编码演进关系图（纯文本未提取）。* 下面第 6–8 页逐一介绍。

---

## 第 6 页

> 原文：ASCII  
> 全称为 American Standard Code for Information Interchange ，美国信息交换标准代码，这是世界上最早最通用的单字节编码系统，主要用来显示现代英语及其他西欧语言。  
> ASCII 码用7位表示，只能表示128个字符。只定义了 $2^7=128$ 个字符，用7bit即可完全编码，而一字节8bit的容量是256，所以一字节 ASCII 的编码最高位总是0。  
> 0～31表示控制字符如回车、退格、删除等；32～126表示打印字符即可以通过键盘输入并且能显示出来的字符；其中48～57为0到9十个阿拉伯数字，65～90为26个大写英文字母，97～122号为26个小写英文字母，其余为一些标点符号、运算符号等，具体可以参考 ASCII 标准表（大家自行百度，不在此赘述）。  
> ISO8859-1  
> ISO-8859-1 又称 Latin-1 ，是一个8位单字节字符集，它把 ASCII 的最高位也利用起来，并兼容了 ASCII ，新增的空间是128，但它并没有完全用完。在 ASCII 编码之上又增加了西欧语言、希腊语、泰语、阿拉伯语、希伯来语对应的文字符号，它是向下兼容 ASCII 编码  
> GB2312,GBK,GB18030

- **精讲**：原文 `27=128` 是上标丢失，实际是 **`2^7 = 128`**。ASCII 中 `'0'=48`、`'A'=65`、`'a'=97` 这三个锚点值得记住（大小写字母差 32）。

---

## 第 7 页

> 原文：GB2312：1980年发布，主要收录6763个汉字、682个符号。不能处理古汉语等罕用字。GB2312 完全兼容 ISO8859-1  
> GBK：1995年制定，扩展了 GB2312，共收录21003个汉字  
> GB18030：2000年发布、2001年强制执行，含少数民族字符，收录超70000汉字，采用单/双/四字节变长编码，向下兼容 GB2312 和 GBK，但实际用得最多的是 GBK 和 GB2312  
> Unicode：设计成固定两个字节，所有字符用16位($2^{16}=65536$)表示，包括英文字符，造成空间浪费，很长一段时间未得到推广应用。

- **精讲**：*两个技术纠错*：(1) GB2312 兼容的是 **ASCII（0–127）**，**不兼容** ISO8859-1 的高 128 位（128–255）；(2) 如第 1 页所说，固定 16 位的是早期 UCS-2，现代 Unicode 码点空间是 21 位（UTF-8/16/32 是它的不同编码实现）。

---

## 第 8 页

> 原文：Unicode 完全重新设计，不兼容 iso8859-1 ，也不兼容任何其他编码。  
> UTF-8  
> 对于英文字母，unicode 也需要两个字节来表示。所以 unicode 不便于传输和存储。因此而产生了 UTF编码 ，UTF-8 全称是（8-bit Unicode Transformation Format）。  
> UTF 编码兼容 iso8859-1 编码，同时也可以用来表示所有语言的字符，不过，UTF 编码是不定长编码，每一个字符的长度从1-4个字节不等。其中，英文字母都是用一个字节表示，而汉字使用三个字节。  
> ❤ 老鸟建议：一般项目都会使用 UTF-8 。  
> 中文乱码问题  
> windows 操作系统默认的编码是 GBK ，Linux 操作系统默认的编码是 UTF-8 。当我们用 open() 时，调用的是操作系统打开的文件，默认的编码是 GBK  
> 【示例】中文字符文件，乱码出现测试  
> 运行结果（Linux 环境中不存在这个问题）：

```python
#测试写入中文
f = open(r"b.txt","w")
f.write("尚学堂\n百战程序员\n")
f.close()
```

- **精讲**：*重要勘误*：原文“UTF 编码兼容 iso8859-1”是错误的！**UTF-8 只兼容 ASCII（0–127）**，不兼容 ISO8859-1 的 128–255 部分。另外记住这条跨平台铁律：**Windows 默认 GBK，Ubuntu/ROS 2 默认 UTF-8**——所以只要写 `open()`，无论在什么系统上，都**永远显式写 `encoding="utf-8"`**！

---

## 第 9 页

> 原文：我们在文件编辑区单击右键，选择 FileEncoding ，选择 GBK 即可：再选择 Reload ，文件即显示正常。  
> 【示例】通过指定文件编码解决中文乱码问题  
> 运行结果：

```python
#测试写入中文
f = open(r"b.txt","w",encoding="utf-8")
f.write("尚学堂\n百战程序员\n")
f.close()
```

- **精讲**：*注：原 PDF 配有 PyCharm 切换 FileEncoding 的截图。* 根治办法不是切编辑器编码，而是代码里统一 `encoding="utf-8"`（写入和读取两端保持一致）。

---

## 第 10 页

> 原文：`write()`/`writelines()`写入数据  
> `write(a)`：把字符串 a 写入到文件中  
> `writelines(b)`：把字符串列表写入文件中，不添加换行符  
> 【操作】添加字符串列表数据到文件中  
> 执行结果：  
> 实时效果反馈  
> 1. 如下关于给文件写入中文的代码，空白处填写的代码是：

```python
f = open(r"d:\bb.txt","w",encoding="utf-8")
s = ["高淇\n","高老三\n","高老四\n"]
f.writelines(s)
f.close()
```

- **精讲**：记住 `writelines()` **不会自动加 `\n`**，列表里每个字符串需自己带 `\n`（或者用 `"\n".join(lines)`）。测验题代码见第 11 页。

---

## 第 11 页

> 原文：A iso8859-1  
> B ascii  
> C utf-8  
> D unicode  
> 答案 1=>C  
> `close()`关闭文件流  
> 由于文件底层是由操作系统控制，所以我们打开的文件对象必须显式调用 `close()` 方法关闭文件对象。当调用 `close()` 方法时，首先会把缓冲区数据写入文件(也可以直接调用 `flush()` 方法)，再关闭文件，释放文件对象。  
> 为了确保打开的文件对象正常关闭，一般结合异常机制的 `finally` 或者 `with` 关键字实现无论何种情况都能关闭打开的文件对象。  
> 【操作】结合异常机制的 `finally` ，确保关闭文件对象

```python
#测试写入中文
f = open(r"b.txt","w",encoding="_____")
f.write("尚学堂\n百战程序员\n")
f.close()
```

- **精讲**：不 `close()` 可能导致数据滞留在内存缓冲区没真正落盘，或者耗尽操作系统文件描述符上限（`Too many open files`）。示例见第 12 页。

---

## 第 12 页

> 原文：实时效果反馈  
> 1. 如下关于文件的操作代码，空白处填写的代码是：  
> A write  
> B print  
> C Close  
> D close  
> 答案 1=>D

```python
try:
    f = open(r"my01.txt","a")
    s = "gaoqi"
    f.write(s)
except BaseException as e:
    print(e)
finally:
    f.close()
```

```python
try:
    f = open(r"my01.txt","a")
    s = "gaoqi"
    f.write(s)
except BaseException as e:
    print(e)
finally:
    f._____()
```

- **精讲**：再次呼应第 10 篇《异常机制》的提醒：`try: f = open(...) finally: f.close()` 在 `open()` 抛错时会在 `finally` 里二次触发 `NameError`，且应避免吞掉 `BaseException`——直接用第 13 页的 `with` 最稳妥！

---

## 第 13 页

> 原文：`with`语句 (上下文管理器 )  
> `with`关键字（上下文管理器）可以自动管理上下文资源，不论什么原因跳出 `with`块，都能确保文件正确的关闭，并且可以在代码块执行完毕后自动还原进入该代码块时的现场。  
> 【操作】使用 `with` 管理文件写入操作  
> 文本文件的读取  
> 文件的读取一般使用如下三个方法：

```python
s = ["高淇\n","高老三\n","高老五\n"]
with open(r"d:\bb.txt","w") as f:
    f.writelines(s)
```

- **精讲**：读取三剑客见第 14 页；提醒这里含中文，实战请务必补上 `encoding="utf-8"`。

---

## 第 14 页

> 原文：1 `read([size])`：从文件中读取 size 个字符，并作为结果返回。如果没有 size 参数，则读取整个文件。读取到文件末尾，会返回空字符串。  
> 2 `readline()`：读取一行内容作为结果返回。读取到文件末尾，会返回空字符串  
> 3 `readlines()`：文本文件中，每一行作为一个字符串存入列表中，返回该列表  
> 【操作】读取一个文件前4个字符 / 文件较小一次读入 / 按行读取 / 使用迭代器（每次返回一行）读取文本文件

```python
with open(r"a.txt","r",encoding="utf-8") as f:
    print(f.read(4))
```

```python
with open(r"d:\bb.txt","r") as f:
    print(f.read())
```

```python
with open(r"bb.txt","r") as f:
    while True:
        fragment = f.readline()
        if not fragment:
            break
        else:
            print(fragment,end="")
```

- **精讲**：**内存安全建议**：大日志文件（动辄几百 MB）千万别直接 `f.read()` 或 `f.readlines()`（可能爆内存），而是像第 15 页那样直接 **`for line in f:`** 逐行流式迭代！

---

## 第 15 页

> 原文：【操作】为文本文件每一行的末尾增加行号  
> 执行前文件内容：  
> `我love u!` / `尚学堂` / `百战程序员`  
> 执行程序后文件内容：  
> `我love u! #1` / `尚学堂 #2` / `百战程序员 #3`  
> 实时效果反馈  
> 1. 如下关于读取文件的代码，空白处填写的代码是：

（接第 14 页迭代器示例：）
```python
with open(r"d:\bb.txt","r") as f:
    for a in f:
        print(a,end="")
```

```python
with open("b.txt","r",encoding="utf-8") as f:
    lines = f.readlines()
    lines2 = [line.rstrip()+"  #"+str(index)+"\n" for index,line in zip(range(1,len(lines)+1),lines)]
with open("b.txt","w",encoding="utf-8") as f:
    f.writelines(lines2)
```

- **精讲**：`for index, line in enumerate(lines, start=1):` 比 `zip(range(1, len(lines)+1), lines)` 更地道！另注意 `end=""` 是因为每行末尾本来就自带 `\n`，不加会多出空行。

---

## 第 16 页

> 原文：A a file  
> B a f  
> C index f  
> D a file  
> 答案 1=>B  
> 二进制文件的读取和写入  
> 二进制文件的处理流程和文本文件流程一致。首先还是要创建文件对象，不过，我们需要指定二进制模式，从而创建出二进制文件对象。例如：  
> `f = open(r"d:\a.txt", 'wb')`   #可写的、重写模式的二进制文件对象  
> `f = open(r"d:\a.txt", 'ab')`   #可写的、追加模式的二进制文件对象  
> `f = open(r"d:\a.txt", 'rb')`   #可读的二进制文件对象  
> 创建好二进制文件对象后，仍然可以使用 `write()` 、 `read()` 实现文件的读写操作。  
> 【操作】读取图片文件，实现文件的拷贝

```python
with open(r"d:\bb.txt","r") as f:
    for ___ in ___:
        print(a,end="")
```

- **精讲**：二进制模式下**不能传 `encoding` 参数**（否则报 `ValueError: binary mode doesn't take an encoding argument`）。图片拷贝代码见第 17 页。

---

## 第 17 页

> 原文：文件对象的常用属性和方法  
> 文件对象属性：`name`（文件名）｜`mode`（打开模式）｜`closed`（是否已关闭，bool）  
> 打开模式：`r`（读）｜`w`（写）｜`a`（追加）｜`b`（二进制）｜`+`（读写）

```python
with open('logo1.png', 'rb') as srcFile, open("ddd.png","wb") as destFile:
    for line in srcFile:
        destFile.write(line)
```

- **精讲**：**一个 `with` 可同时打开多个文件**，用逗号分隔！拷贝大二进制文件其实用 `shutil.copyfile()` 或分块 `chunk = src.read(65536)` 更高效（因为二进制图片里没有“行”概念）。

---

## 第 18 页

> 原文：文件对象的常用方法：  
> `read([size])`｜`readline()`｜`readlines()`｜`write(str)`｜`writelines(s)`｜`seek(offset[, whence])`（`0` 文件头、`1` 当前位置、`2` 文件尾）｜`tell()`（返回当前位置）｜`truncate([size])`（截断）｜`flush()`（刷缓冲不关文件）｜`close()`（刷缓冲并关文件）  
> 文件任意位置操作  
> 【示例】 `seek()` 移动文件指针示例

- **精讲**：写实时传感器/实验日志时，`flush()` 很实用——能防止程序意外断电时最后几秒数据还留在缓冲区里没写入 SD 卡（如 OriginBot RDK X5）。*注：原文 `seek()` 说明里有微小语序/重复文字（`off为正...`、`写入文件文件`），理解即可。*

---

## 第 19 页

> 原文：使用 `pickle` 序列化  
> 序列化指的是：将对象转化成“串行化”数据形式，存储到硬盘或通过网络传输到其他地方。反序列化是指相反的过程，将读取到的“串行化数据”转化成对象。

```python
#e.txt的内容是：abcefghljklmn
with open("e.txt","r",encoding="utf-8") as f:
    print("文件名是：{0}".format(f.name))  #文件名是：e.txt
    print(f.tell())                      #0
    print("读取的内容：{0}".format(str(f.readline()))) #读取的内容：abcdefghijklmn
    print(f.tell())                      #14
    f.seek(3,0)
    print("读取的内容：{0}".format(str(f.readline()))) #读取的内容：defghijklmn
```

- **精讲**：*细节抓虫与提醒*：(1) 注释第一行 `abcefghljklmn` 漏了 `d` 且把 `i` 写成了 `l`，后面输出是 14 个字符 `abcdefghijklmn`；(2) **重要规则**：在文本模式（`"r"`）下，`f.seek(3, 0)` 只对纯 ASCII 碰巧成立，遇到 UTF-8 多字节中文容易切在字符中间报乱码/报错！需要任意字节偏移定位请使用 **`"rb"`** 二进制模式。

---

## 第 20 页

> 原文：我们可以使用`pickle`模块中的函数，实现序列化和反序列操作。  
> Python中，一切皆对象，对象本质上就是一个“存储数据的内存块”。有时候，我们需要将“内存块的数据”保存到硬盘上，或者通过网络传输到其他的计算机上。这时候，就需要“对象的序列化和反序列化”。对象的序列化机制广泛的应用在分布式、并行系统上。  
> 序列化：`pickle.dump(obj, file)`  
> 反序列化：`pickle.load(file)`  
> 【操作】将对象序列化到文件中  
> 【操作】将获得的数据反序列化成对象

```python
import pickle
with open("data.dat","wb") as f:
    name = "高淇"
    age = 34
    score = [90,80,70]
    resume = {'name':name,'age':age,'score':score}
    pickle.dump(resume,f)
```

- **精讲**：> [!WARNING]
  > **安全与 ROS 2 选型警告**：`pickle.load()` 在反序列化时可以**执行任意 Python 代码**，**绝对不要加载来自网络或不可信来源的 `.pkl`/`.dat` 文件！** 且 `pickle` 跨语言（C++ ↔ Python）无法互通。  
  > 在 **ROS 2** 中：配置文件/航点列表用 **YAML（`yaml.safe_load`）** 或 **JSON**；消息网络传输用 **DDS CDR 序列化**；录制传感器数据用 **rosbag2（`.mcap`/`.db3`）**。

---

## 第 21 页

> 原文：执行结果：  
> `{'name': '高淇', 'age': 34, 'score': [90, 80, 70]}`  
> CSV文件的操作  
> csv是逗号分隔符文本格式，常用于数据交换、Excel文件和数据库数据的导入和导出。  
> 与Excel文件不同，CSV文件中：值没有类型（所有值都是字符串）/ 不能指定字体颜色等样式 / 不能指定单元格宽高或合并单元格 / 没有多个工作表 / 不能嵌入图像图表  
> Python标准库的模块`csv`提供了读取和写入csv格式文件的对象。我们在excel中建立一个简单的表格，另存为 csv(逗号分隔)，查看文件内容：

```python
import pickle
with open("data.dat","rb") as f:
    resume = pickle.load(f)
    print(resume)
```

- **精讲**：CSV 在机器人实验里非常常用——比如记录 `(timestamp, x, y, yaw, v, w)` 轨迹评估数据，随后丢进 Python `pandas`/`matplotlib` 画轨迹对比图。

---

## 第 22 页

> 原文：示例 CSV 文件内容：  
> `姓名,年龄,工作,薪水` / `高淇,18,程序员,50000` / `高老三,19,测试工程师,20000` / `高老五,20,人工智能开发,50000`  
> `csv.reader`对象和 csv文件读取  
> 【操作】 `csv.reader` 对象于从csv文件读取数据  
> 执行结果：  
> `['姓名', '年龄', '工作', '薪水']`  
> `['高淇', '18', '程序员', '50000']`  
> `['高老三', '19', '测试工程师', '20000']`  
> `['高老五', '20', '人工智能开发', '50000']`

```python
import csv
with open(r"d:\a.csv") as a:
    a_csv = csv.reader(a)        #创建csv对象,它是一个包含所有数据的列表，每一行为一个元素
    headers = next(a_csv)        #获得列表对象，包含标题行的信息
    print(headers)
    for row in a_csv:           #循环打印各行内容
        print(row)
```

- **精讲**：*精确补充*：`csv.reader(a)` 返回的是**迭代器**（不是一次性把所有行加载进内存的列表），所以可以用 `next(a_csv)` 取出表头。读中文 CSV 记得传 `encoding="utf-8-sig"`（可自动去掉 Excel 保存的 BOM 头 `\ufeff`）。若每行想按列名取值，推荐 `csv.DictReader(a)`。

---

## 第 23 页

> 原文：`csv.writer`对象和 csv文件写入  
> 【操作】 `csv.writer` 对象写一个csv文件  
> 执行结果：  
> `工号,姓名,年龄,地址,月薪`  
> `1001,高淇,18,西三旗1号院,50000`  
> `1002,高八,19,西三旗1号院,30000`  
> `os`和 `os.path`模块

```python
import csv
headers = ["工号","姓名","年龄","地址","月薪"]
rows = [("1001","高淇",18,"西三旗1号院","50000"),("1002","高八",19,"西三旗1号院","30000")]
with open(r"d:\b.csv","w") as b:
    b_csv = csv.writer(b)        #创建csv对象
    b_csv.writerow(headers)      #写入一行（标题）
    b_csv.writerows(rows)        #写入多行（数据）
```

- **精讲**：**Windows 必踩坑**：写 CSV 时必须加 **`newline=""`** 和 `encoding="utf-8"`——即 `open(path, "w", encoding="utf-8", newline="")`，否则 Windows 上用 Excel 或文本编辑器打开会发现**每两行之间多出一个空行**！

---

## 第 24 页

> 原文：`os`模块可以帮助我们直接对操作系统进行操作。我们可以直接调用操作系统的可执行文件、命令，直接操作文件、目录等等。  
> ⚠ `os`模块是做系统运维非常重要的基础。  
> `os`模块 -调用操作系统命令  
> `os.system` 可以帮助我们直接调用系统的命令  
> 【示例】 `os.system` 调用windows系统的记事本程序  
> 【示例】 `os.system` 调用windows系统中ping命令

```python
import os
os.system("notepad.exe")
```

```python
import os
os.system("ping www.baidu.com")
```

- **精讲**：**现代工程最佳实践**：调用外部命令优先使用标准库 **`subprocess.run(["ping", "-c", "4", "example.com"], check=True)`**，它能防命令注入、拿到返回码与输出文本，跨平台也比 `os.system()` 可靠得多。

---

## 第 25 页

> 原文：运行结果：（`ping www.a.shifen.com` 4 次回复统计）  
> ⚠ Linux是命令行操作更容易，我们可以通过`os.system`可以更加容易的调用相关的命令；  
> 控制台输出中文可能会有乱码问题，可以在 file-->setting 中设置：

- **精讲**：*注：原 PDF 底部配有 PyCharm 设置截图。* 在 ROS 2 里启动其他节点/命令尽量用 **`launch` 文件（`Node`/`ExecuteProcess`）**，不要在业务节点里写 `os.system("ros2 run ...")`！

---

## 第 26 页

> 原文：`os.startfile`：直接调用可执行文件  
> 【示例】运行安装好的微信  
> 运行结果：  
> 实时效果反馈

```python
import os
os.startfile(r"C:\Program Files (x86)\Tencent\WeChat\WeChat.exe")
```

- **精讲**：**平台警告**：`os.startfile()` **仅限 Windows**！放到 Ubuntu / OriginBot Linux 上直接报 `AttributeError: module 'os' has no attribute 'startfile'`。

---

## 第 27 页

> 原文：1. 如下关于 `os` 模块，说法错误是：  
> A `os`模块 可以帮助我们直接对操作系统进行操作  
> B `os`模块 可以直接调用操作系统的可执行文件  
> C `os`模块 可以直接直接操作文件、目录  
> D `os`模块 可以直接实现文件的压缩和解压缩  
> 答案 1=>D  
> `os`模块 -文件和目录操作  
> 我们可以通过前面讲的文件对象实现对于文件内容的读写操作。如果，还需要对文件和目录做其他操作，可以使用 `os` 和 `os.path` 模块。  
> `os` 模块下常用操作文件的方法：  
> `remove(path)`｜`rename(src,dest)`｜`stat(path)`｜`listdir(path)`  
> `os` 模块下关于目录操作的相关方法，汇总如下：

- **精讲**：压缩/解压缩由 `zipfile`、`tarfile`、`shutil` 负责，不是 `os`。另注意原文 C 项有重复词“直接直接”。

---

## 第 28 页

> 原文：`os` 目录方法表：`mkdir(path)`｜`makedirs(path1/path2/...)`｜`rmdir(path)`｜`removedirs(...)`｜`getcwd()`｜`chdir(path)`｜`walk()`｜`sep`  
> 【示例】 `os` 模块：创建、删除目录、获取文件信息等

```python
#测试os模块中，关于文件和目录的操作
import os
#打印基本的信息
print(os.name)  #windows-->nt  linux-->posix
print(os.sep)   #windows-->\   linux-->/
print(repr(os.linesep))   #windows-->\r\n  linux-->\n
a = '3'
print(a)
print(repr(a))      #repr可以显示数据信息
#获取文件和文件夹的相关信息
print(os.stat("my01.py"))
#关于工作目录的操作
print(os.getcwd())   #获得当前工作目录
os.chdir("d:")      #当前的工作目录就变成了d：的根目录
######创建目录、删除目录
#os.mkdir("书籍")
```

- **精讲**：**ROS 2 关键提醒**：写 `launch.py` 或读取 `config/*.yaml`、URDF 文件时，**千万不要依赖 `os.getcwd()` 或相对路径 `"config/params.yaml"`**（因为你在不同目录下 `ros2 launch` 结果就全错！）。标准做法是用：
  ```python
  from ament_index_python.packages import get_package_share_directory
  import os
  yaml_path = os.path.join(get_package_share_directory("patrol_bringup"), "config", "profiles", "sim_mock.yaml")
  ```
  或用 `Path(get_package_share_directory(...)) / "config" / ...`！

---

## 第 29 页

> 原文：`os.path` 模块方法表：  
> `isabs`｜`isdir`｜`isfile`｜`exists`｜`getsize`｜`abspath`｜`dirname`｜`getatime`｜`getmtime`｜`walk(top,func,arg)`｜`join(path,*paths)`｜`split(path)`｜`splitext(path)`  
> `os.path`模块提供了目录相关（路径判断、路径切分、路径连接、文件夹遍历）的操作  
> 【示例】测试 `os.path` 中常用方法

（接第 28 页末段：）
```python
#os.rmdir("书籍")
######创建多级目录
# os.makedirs("电影/港台/周星驰")
# os.rename("电影","movie")
dirs = os.listdir("movie")
print(dirs)
```

```python
#测试os.path常用方法
import os
```

- **精讲**：*Python 3 勘误*：表格里的 **`os.path.walk(top, func, arg)`** 是 **Python 2 旧函数，Python 3 已删除！** 请统一用 `os.walk()` 或 `Path.rglob()`。

---

## 第 30 页

> 原文：（接第 29 页 `os.path` 示例）

```python
import os.path
#################获得目录、文件基本信息######################
print(os.path.isabs("d:/a.txt"))    #是否绝对路径
print(os.path.isdir("d:/a.txt"))    #是否目录
print(os.path.isfile("d:/a.txt"))   #是否文件
print(os.path.exists("a.txt"))      #文件是否存在
print(os.path.getsize("a.txt"))     #文件大小
print(os.path.abspath("a.txt"))     #输出绝对路径
print(os.path.dirname("d:/a.txt"))  #输出所在目录
########获得创建时间、访问时间、最后修改时间##########
print(os.path.getctime("a.txt"))    #返回创建时间
print(os.path.getatime("a.txt"))    #返回最后访问时间
print(os.path.getmtime("a.txt"))    #返回最后修改时间
################对路径进行分割、连接操作####################
path = os.path.abspath("a.txt")     #返回绝对路径
```

- **精讲**：用 `pathlib.Path` 写这些会直观很多：`p = Path("a.txt")`，对应 `p.exists()`、`p.is_file()`、`p.resolve()`、`p.parent`、`p.suffix`、`p.stem`。

---

## 第 31 页

> 原文：【示例】列出指定目录下所有的 `.py` 文件，并输出文件名

（接第 30 页：）
```python
print(os.path.split(path))          #返回元组：目录、文件
('C:\\Users\\Administrator\\PycharmProjects\\mypro_io\\test_os', 'a.txt')
print(os.path.splitext(path))       #返回元组：路径、扩展名
('C:\\Users\\Administrator\\PycharmProjects\\mypro_io\\test_os\\a', '.txt')
print(os.path.join("aa","bb","cc")) #返回路径：aa/bb/cc
```

```python
#列出指定目录下所有的.py文件，并输出文件名
import os
import os.path
path = os.getcwd()
file_list = os.listdir(path) #列出子目录和子文件
for filename in file_list:
        pos = filename.rfind(".")
        if filename[pos+1:]=="py":
            print(filename,end="\t")
print("##################")
file_list2 = [filename for filename in os.listdir(path) if filename.endswith(".py")]
for filename in file_list2:
```

- **精讲**：*小细节*：(1) `os.path.join("aa", "bb", "cc")` 在 Linux 输出 `'aa/bb/cc'`，在 Windows 输出 `'aa\\bb\\cc'`；(2) 第 1 种手写 `rfind(".")` 有隐藏 bug：如果目录里有个无后缀、正好叫 `py` 的文件，`pos` 为 `-1`，`filename[0:]` 也会误命中！第 2 种 `filename.endswith(".py")` 更安全（或用 `glob('*.py')` / `Path(path).glob('*.py')`）。

---

## 第 32 页

> 原文：`walk()`递归遍历所有文件和目录  
> `os.walk(top[, topdown=True[, onerror=None[, followlinks=False]]])`  
> 其中，`top`: 是要遍历的目录。`topdown`: 可选，`True`，先遍历 top 目录再遍历子目录。  
> 返回三元组（`root`、`dirs`、`files`）：  
> - `root`：当前正在遍历的文件夹本身  
> - `dirs`：一个列表，该文件夹中所有的目录的名字  
> - `files`：一个列表，该文件夹中所有的文件的名字  
> 【示例】使用 `walk()` 递归遍历所有文件和目录

（接第 31 页末行：）
```python
    print(filename,end="\t")
```

- **精讲**：**ROS 2 `setup.py` 实用场景**：安装 `config/` 或 `worlds/` 下多层子目录文件时，常用 `glob` 或 `os.walk()` 自动收集 `data_files`。示例见第 33 页。

---

## 第 33 页

> 原文：若目录结构是：  
> 运行结果：

```python
import os
path = os.getcwd()
list_files = os.walk(path,topdown=False)
for root,dirs,files in list_files:
    for name in files:
        print(os.path.join(root,name))
    for name in dirs:
        print(os.path.join(root,name))
```

- **精讲**：`topdown=False` 表示自底向上遍历（常用于递归删除非空目录，先删文件再删目录）。*注：本页目录树和输出为原 PDF 截图。*

---

## 第 34 页

> 原文：`shutil`模块 (拷贝和压缩 )  
> `shutil` 模块是python标准库中提供的，主要用来做文件和文件夹的拷贝、移动、删除等；还可以做文件和文件夹的压缩、解压缩操作。  
> `os` 模块提供了对目录或文件的一般操作。`shutil` 模块作为补充，提供了移动、复制、压缩、解压等操作，这些 `os` 模块都没有提供。  
> 【示例】实现文件的拷贝  
> 【示例】实现递归的拷贝文件夹内容(使用 `shutil` 模块)

```python
import shutil
#copy文件内容
shutil.copyfile("a.txt","a_copy.txt")
```

- **精讲**：补充：拷贝文件并保留权限/修改时间用 `shutil.copy2()`；递归删除整个非空目录用 `shutil.rmtree()`（**极其危险，删前务必确认路径！**）。

---

## 第 35 页

> 原文：将文件夹“电影/学习”下面的内容拷贝到文件夹“音乐”下。拷贝时忽略所有的 html 和 htm 文件。运行结果如下：  
> 实时效果反馈  
> 1. 如下关于 `shutil` 模块，说法错误的是：  
> A `shutil` 模块是python标准库中提供的  
> B `shutil` 模块主要用来做文件和文件夹的拷贝、移动、删除  
> C `shutil` 模块可以做文件和文件夹的压缩、解压缩操作  
> D `shutil` 模块可以调用操作系统的可执行文件  
> 答案 1=>D

```python
import shutil
#"音乐"文件夹不存在才能用。
shutil.copytree("电影/学习","音乐",ignore=shutil.ignore_patterns("*.html","*.htm"))
```

- **精讲**：*版本补充*：从 **Python 3.8+** 起，`shutil.copytree(..., dirs_exist_ok=True)` 已支持向已存在的目标目录合并拷贝！

---

## 第 36 页

> 原文：【示例】实现将文件夹所有内容压缩(使用 `shutil` 模块)  
> 【示例】实现将压缩包解压缩到指定文件夹(使用 `shutil` 模块)  
> 递归遍历目录下所有文件

```python
import shutil
import zipfile
#将"电影/学习"文件夹下所有内容压缩到"音乐2"文件夹下生成movie.zip
#shutil.make_archive("音乐2/movie","zip","电影/学习")
#压缩:将指定的多个文件压缩到一个zip文件
#z = zipfile.ZipFile("a.zip","w")
#z.write("1.txt")
#z.write("2.txt")
#z.close()
```

```python
import shutil
import zipfile
#解压缩：
z2 = zipfile.ZipFile("a.zip","r")
z2.extractall("d:/")  #设置解压的地址
z2.close()
```

- **精讲**：同样推荐用 `with zipfile.ZipFile("a.zip", "r") as z2:` 自动关闭句柄；另提醒解压外部 ZIP 时需防范恶意相对路径（Zip Slip 漏洞）。*注：第 1 段示例代码全部被注释掉了，取消注释后才实际执行。*

---

## 第 37 页

> 原文：【示例】使用递归算法遍历目录下所有文件

```python
import os
import os.path
#递归遍历目录树
def my_print_file(path,level):
    child_files = os.listdir(path)
    for file in child_files:
        file_path = os.path.join(path,file)
        print("\t"*level+file_path[file_path.rfind(os.sep)+1:])
        if os.path.isdir(file_path):
            my_print_file(file_path,level+1)
my_print_file("电影",0)
```

- **精讲**：这是一个很好的递归练手题（本质是深度优先搜索 DFS）；实际工程里直接用现成的 `os.walk()` 或 `Path.rglob("*")` 更简洁，而且不会因为符号链接成环引发无限递归。`file_path[file_path.rfind(os.sep)+1:]` 可直接简化为 **`file`**（或 `os.path.basename(file_path)`）！

---

## 本篇速查表

| 主题 | 推荐写法 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 读写文本 | `with open(p, "r", encoding="utf-8") as f:` | Windows 默认 GBK、Linux 默认 UTF-8；务必显式 UTF-8 |
| 读写 CSV | `open(p, "w", encoding="utf-8", newline="")` | 不加 `newline=""` 在 Windows 会多空行；读含 BOM 文件用 `utf-8-sig` |
| 序列化选型 | 配置/航点：**YAML (`yaml.safe_load`) / JSON** | 切勿 `pickle.load()` 不可信文件；传感器数据用 `rosbag2` |
| 路径操作 | `pathlib.Path` 或 `os.path.join` | ROS 2 包内查文件用 `get_package_share_directory()`，别靠 `getcwd()` |
| 外部命令 | `subprocess.run([...], check=True)` | 少用 `os.system`；`os.startfile` 仅 Windows 可用 |
| 遍历与拷贝 | `os.walk()`、`Path.rglob()`、`shutil.copytree` | `os.path.walk` 已在 Python 3 移除；`rmtree` 删前二次确认 |
| 编码勘误 | UTF-8 兼容 ASCII（0–127），不兼容 ISO8859-1 | `cPickle` 已并入 `pickle`；`seek` 任意偏移需用 `"rb"` 模式 |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 上一篇：[Python 10｜异常机制](./python_10_异常机制_精读.md) ｜ 下一篇：[Python 12｜模块](./python_12_模块_精读.md)
