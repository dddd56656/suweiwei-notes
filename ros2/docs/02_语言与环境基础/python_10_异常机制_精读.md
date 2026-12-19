# Python 10｜异常机制（逐页逐句精读）

> 源文件：`2 ROS2语言基础/python/文档/10_异常机制.pdf`（共 31 页，提取文本 12,290 字符）  
> 提取源：[10_异常机制.txt](file:///C:/Users/root/orca/projects/pdf_reader/_extracted_raw/2 ROS2语言基础/python/文档/10_异常机制.txt)  
> ⚠️ **低文本/截图页声明**：本 PDF 第 **31 页**（2 字符，含 1 张图片）为截图尾页；全篇 31 页均含流程图/报错或 IDE 截图，纯文本提取不含图中图形内容，下文已如实标注。

---

## 第 1 页

> 原文：异常是什么？  
> 软件程序在运行过程中，非常可能遇到刚刚提到的这些问题，我们称之为异常，英文是： Exception ，意思是例外。遇到这些例外情况，或者叫异常，我们怎么让写的程序做出合理的处理，安全的退出，而不至于程序崩溃呢？我们本章就要讲解这些问题。  
> 工作中，程序遇到的情况不可能完美。比如：程序要打开某个文件，这个文件可能不存在或者文件格式不对；程序在运行着，但是内存或硬盘可能满了等等。  
> 伪代码说明异常机制  
> 如果我们要拷贝一个文件，在没有异常机制的情况下，我们需要考虑各种异常情况，伪代码如下：

- **精讲**：**ROS 2 机器人尤为如此**——串口突然松了、雷达一帧没收到、YAML 配置文件路径写错、用户按下 `Ctrl+C`，程序必须**优雅降级或安全停车退出**，不能直接崩在现场。*注：伪代码图在原 PDF 中为图片。*

---

## 第 2 页

> 原文：这种方式，有两个坏处：  
> 1 逻辑代码和错误处理代码放一起！  
> 2 程序员本身需要考虑的例外情况较复杂，对程序员本身要求较高！  
> 如上情况，如果是用Python的异常机制来处理，对比如下：  
> 异常机制本质：当程序出现异常，程序安全的退出、处理完后继续执行的机制

- **精讲**：异常机制让正常业务代码集中在 `try` 里，错误处理集中到 `except` 里，逻辑清爽、可维护性倍增。*注：原页对比伪代码为图片。*

---

## 第 3 页

> 原文：python中，引进了很多用来描述和处理异常的类，称为异常类。异常类定义中包含了该类异常的信息和对异常进行处理的方法。下面较为完整的展示了python中内建异常类的继承层次：  
> 我们处理一下，遇到的第一个异常：  
> python中一切都是对象，异常也采用对象的方式来处理。处理过程：  
> 1 抛出异常：在执行一个方法时，如果发生异常，则这个方法生成代表该异常的一个对象，停止当前执行路径，并把异常对象提交给解释器。  
> 2 捕获异常：解释器得到该异常后，寻找相应的代码来处理该异常  
> 异常的解决思路

```python
#测试简单的0不能做除数异常
a = 3/0
```

```text
Traceback (most recent call last):
  File "...mypro_exception/my01.py", line 1, in <module>
    a = 3/0
ZeroDivisionError: division by zero
Process finished with exit code 1
```

- **精讲**：记住继承树的顶层关系（原 PDF 此处有继承层次图）：`BaseException` 下主要有 **`KeyboardInterrupt`、`SystemExit`、`Exception`**。**关键**：日常业务代码只应捕获 `Exception` 及其子类；`KeyboardInterrupt` 专门留给 `Ctrl+C` 优雅退出！

---

## 第 4 页

> 原文：解决异常问题的态度  
> 1 学习完异常相关知识点，只是开始对异常有些认识，不意味着你会调试任何异常；  
> 2 调试异常，需要大量的经验作为基础。因此，大家不要在此停留，继续往后学习。碰到每个异常，都要花心思去解决而不要动不动张口问人。通过自己的努力无法解决，再去找老师同学帮助解决。  
> 解决每一个遇到的异常，建议大家遵循如下三点：  
> 1 不慌张，细看信息，定位错误。看清楚报的错误信息，并定位发生错误的地方。  
> 2 百度并查看十个相关帖子。将异常类信息进行百度，至少查看十个以上的相关帖子。  
> 3 以上两步仍然无法解决，找老师和同学协助解决。  
> 正常情况，自己遵循如上步骤解决30个以上的错误，就能积累初步的调试经验，以后遇到的大部分错误都能独立完成。  
> 异常解决的关键：定位  
> 当发生异常时，解释器会报相关的错误信息，并会在控制台打印出相关错误信息。我们只需按照从上到下的顺序即可追溯（Trackback）错误发生的过程，最终定位引起错误的那一行代码。  
> 【示例】追溯异常发生的过程

```python
def a():
    print("run in a() start! ")
    num = 1/0
    print("run in a() end! ")
```

- **精讲**：*拼写与工具建议*：(1) `Trackback` 是笔误，标准英文是 **`Traceback`**（回溯栈）；(2) 看报错的诀窍其实是**从下往上看**——最后一行是错误类型与原因，往上第一条你自己写的文件路径/行号通常就是真凶；(3) 查 ROS 2 报错优先搜 Python/ROS 官方文档、Robotics Stack Exchange 与 GitHub Issues，比百度效率高得多。

---

## 第 5 页

> 原文：控制台打印结果：

（接第 4 页代码：）
```python
def b():
    print("run in b() start!")
    a()
    print("run in b() end! ")
def c():
    print("run in c() start!")
    b()
    print("run in c() end! ")
print("step1")
c()
print("step2")
```

```text
step1
run in c() start!
run in b() start!
run in a() start!
Traceback (most recent call last):
  File "...mypro_exception/my01.py", line 17, in <module>
    c()
  File "...mypro_exception/my01.py", line 12, in c
    b()
  File "...mypro_exception/my01.py", line 7, in b
    a()
  File "...mypro_exception/my01.py", line 3, in a
    num = 1/0
```

- **精讲**：完整的调用栈追踪：`module -> c() -> b() -> a()`，异常一旦抛出且没人接住，后续的 `end!` 和 `step2` 全都不再执行（输出末尾两行延续至第 6 页）。

---

## 第 6 页

> 原文：实时效果反馈  
> 1. 如下关于异常机制本质，说法正确的是：  
> A 当程序出现异常，程序彻底退出  
> B 当程序出现异常，程序出现不可知的结果  
> C 当程序出现异常，程序安全的退出、处理完后继续执行的机制  
> D 当程序出现异常，程序随机终止到某行代码  
> 2. 碰到异常，错误的态度是：  
> A 不慌张，细看信息，定位错误。  
> B 百度并查看十个相关帖子。  
> C 百度无法解决，问老师  
> D 慌张，我能力不行，我错了。马上让老师帮忙调错  
> 答案 1=>C 2=>D  
> try和 except结构

（接第 5 页报错尾行：）
```text
ZeroDivisionError: division by zero
Process finished with exit code 1
```

- **精讲**：`exit code 1` 表示程序非正常结束；正常退出返回 `0`。

---

## 第 7 页

> 原文：`try...一个 except`结构  
> `try...except` 是最常见的异常处理结构。结构如下：  
> 1 `try` 块包含着可能引发异常的代码，`except` 块则用来捕捉和处理发生的异常。  
> 2 执行的时候，如果 `try` 块中没有引发异常，则跳过 ecept 块继续执行后续代码；  
> 3 执行的时候，如果 `try` 块中发生了异常，则跳过 `try` 块中的后续代码，跳到相应的 `except` 块中处理异常；异常处理完后，继续执行后续代码。  
> 【示例】遇到异常的执行顺序

```python
try:
    被监控的可能引发异常的语句块
except BaseException [as e]:
    异常处理语句块
```

```python
#测试简单的0不能做除数异常
try:
    print("step1")
    a = 3/0
    print("step2")
except BaseException as e:
    print("step3")
    print(e)
print("step4")
```

- **精讲**：*拼写与重大避坑*：(1) 原文第 2 条 `ecept` 是笔误，应为 `except`；(2) 教学示例用了 `except BaseException as e:`，但**生产代码和 ROS 2 中切忌滥用 `BaseException`！** 它会把 `KeyboardInterrupt`（Ctrl+C）和 `SystemExit` 也吞掉，导致节点杀不死。常规捕获请写 `except ZeroDivisionError:` 或 `except Exception as e:`。

---

## 第 8 页

> 原文：除数为 0 ，遇到异常输出结果：  
> 【示例】循环输入数字，如果不是数字则处理异常；直到输入 88 ，则结束循环。

```text
step1
step3
division by zero
step4
```

- **精讲**：`step2` 被跳过，直接进入 `except`，处理完继续跑 `step4`。“循环输入数字”的代码见第 9 页。

---

## 第 9 页

> 原文：执行结果：  
> 1. 如下关于异常的代码，空白处填写的代码是：

```python
while True:
    try:
        x = int(input("请输入一个数字："))
        print("您入的数字是",x)
        if x==88:
            print("退出程序")
            break
    except:
        print("异常：输入的不是一个数字")
```

```text
请输入一个数字：10
您入的数字是 10
请输入一个数字：abc
异常：输入的不是一个数字
请输入一个数字：88
您入的数字是 88
退出程序
```

- **精讲**：*严重提醒*：这里用了“裸 `except:`”，等价于 `except BaseException:`！在这个 `while True` 死循环里如果用户按 **`Ctrl+C`** 想强行退出，裸 `except:` 会打印“输入的不是一个数字”然后**拒绝退出**！正确写法应精准捕获 **`except ValueError:`**！（另：提示文字“您入的数字是”漏了“输”字。）

---

## 第 10 页

> 原文：A Try Except e  
> B try except e  
> C try exception e  
> D try except except  
> 答案 1=>B  
> `try...多个 except`结构

```python
#测试简单的0不能做除数异常
____:
    print("step1")
    a = 3/0
    print("step2")
_____ BaseException as e:
    print("step3")
    print(____)
print("step4")
```

- **精讲**：Python 关键字严格全小写：`try`、`except`、`as`。

---

## 第 11 页

> 原文：上面的结构可以捕获所有的异常，工作中也很常见。但是，从经典理论考虑，一般建议尽量捕获可能出现的多个异常（按照先子类后父类的顺序），并且针对性的写出异常处理代码。为了避免遗漏可能出现的异常，可以在最后增加 BaseException 。结构如下：  
> 【示例】多个 except 结构  
> 执行结果：

```python
try:
    被监控的、可能引发异常的语句块
except Exception1:
    处理Exception1的语句块
except Exception2:
    处理Exception2的语句块
[...]
except BaseException:
    处理可能遗漏的异常的语句块
```

```python
try:
    a = input("请输入被除数：")
    b = input("请输入除数：")
    c = float(a)/float(b)
    print(c)
except ZeroDivisionError:
    print("异常：除数不能为0")
except TypeError:
    print("异常：除数和被除数都应该为数值类型")
except BaseException as e:
    print(e)
    print(type(e))
```

- **精讲**：*两个抓虫*：(1) 在本例中输入 `"abc"` 给 `float("abc")`，实际抛出的是 **`ValueError`**，**不是** `TypeError`，所以会跳过 `except TypeError:` 落进最后一个兜底分支；(2) 最后的兜底一般写 **`except Exception as e:`**（把 `KeyboardInterrupt` 留给外层处理）。先子类后父类，否则父类放最前面会把子类异常全部“截胡”。

---

## 第 12 页

> 原文：实时效果反馈  
> 1. 如下关于异常机制的代码，执行结果是：  
> A 异常：除数不能为0  
> B 程序有错误  
> C 异常：除数不能为0； 程序有错误  
> D 程序有错误； 异常：除数不能为0；  
> 答案 1=>A  
> `try...except...else`结构  
> `try...except...else` 结构增加了 `else` 块。如果 `try` 块中没有抛出异常，则执行 `else` 块。如果 `try` 块中抛出异常，则执行 `except` 块，不执行 `else` 块。  
> 【示例】 `try...except...else` 结构执行测试

（第 11 页输出：）
```text
请输入被除数：10
请输入除数：0
异常：除数不能为0
```

（测验题代码：）
```python
try:
    b = 3/0
except ZeroDivisionError:
    print("异常：除数不能为0")
except BaseException:
    print("程序有错误")
```

- **精讲**：多个 `except` 最多只命中**第一个匹配项**，执行完就跳出整个 `try` 结构，不会顺延执行下面的 `except`。

---

## 第 13 页

> 原文：发生异常的执行情况（执行 except 块，没有执行 else ）：  
> 没有发生异常的执行情况（执行完 try 块后，执行 else ）：  
> 实时效果反馈  
> 1. 如下关于异常的代码，直接结果正确的是：

```python
try:
    a = input("请输入被除数：")
    b = input("请输入除数：")
    c = float(a)/float(b)
except BaseException as e:
    print(e)
else:
    print("除的结果是：",c)
```

```text
请输入被除数：5
请输入除数：0
float division by zero
```

```text
请输入被除数：10
请输入除数：5
除的结果是： 2.0
```

```python
try:
    b = 3/2
    print("正在运算")
except BaseException:
    print("0不能做除数")
else:
    print("除的结果是：",b)
```

- **精讲**：*小笔误*：`直接结果` 应为“执行结果”。`else` 的设计意图很优雅：**只把真正可能出错的那一两行放进 `try`**，后续“成功才要做的逻辑”放进 `else`，避免不小心掩盖后续代码里真正的 bug。

---

## 第 14 页

> 原文：A 正在运算 除的结果是:1.5  
> B 正在运算 0不能做除数  
> C 0不能做除数  
> D 除的结果是：1.5  
> 答案 1=>A  
> `try...except...finally`结构  
> `try...except...finally` 结构中，`finally` 块无论是否发生异常都会被执行；通常用来释放 `try` 块中申请的资源。

- **精讲**：**ROS 2 `rclpy` 经典启动/收尾模板**：
  ```python
  def main(args=None):
      rclpy.init(args=args)
      node = PatrolNode()
      try:
          rclpy.spin(node)
      except KeyboardInterrupt:
          pass
      finally:
          node.destroy_node()
          if rclpy.ok():
              rclpy.shutdown()
  ```
  无论你是正常退出还是按了 `Ctrl+C`，`finally` 都保证安全销毁节点与关闭上下文！（注：Jazzy/Humble 下 `rclpy.try_shutdown()` 更简洁防重复 shutdown 报错。）

---

## 第 15 页

> 原文：【示例】 `try...except...finally` 结构简单测试  
> 执行结果如下：  
> 【示例】读取文件， finally 中保证关闭文件资源

```python
try:
    a = input("请输入一个被除数：")
    b = input("请输入一个除数：")
    c = float(a)/float(b)
except BaseException as e:
    print(e)
else:
    print(c)
finally:
    print("我是finally中的语句，无论发生异常与否，都执行！")
print("程序结束！")
```

```text
请输入被除数：10
请输入除数：0
float division by zero
我是finally中的语句，无论是否发生异常都执行
```

- **精讲**：完整的四段式顺序：**`try` → (`except` 或 `else`) → `finally`**。注意原输出结果漏印了最后一行 `程序结束！`（实际运行会打印）。“读取文件”示例见第 16 页。

---

## 第 16 页

> 原文：发生异常的执行结果：  
> `return`语句和异常处理问题  
> 由于 `return` 有两种作用：结束方法运行、返回值。我们一般不把 `return` 放到异常处理结构中，而是放到方法最后。  
> 【示例】 `return` 和异常结构的正确处理方式

```python
try:
    f = open("d:/a.txt",'r')
    content = f.readline()
    print(content)
except BaseException as e:
    print(e)
finally:
    f.close()       #释放资源。此处也可能会发生异常。若发生异常，则程序终止,不会继续往下执行
print("step4")
```

```text
Traceback (most recent call last):
[Errno 2] No such file or directory: 'd:/a.txt'
  File "...mypro_exception/my01.py", line 8, in <module>
    f.close()       #释放资源。此处也可能会发生异常。若发生异常，则程序终止,不会继续往下执行
NameError: name 'f' is not defined
Process finished with exit code 1
```

- **精讲**：**非常经典的实战坑**：`open()` 失败时变量 `f` 根本没创建成功，进入 `finally` 后调 `f.close()` 反而二次报错 `NameError`！解决方案：要嘛先在 `try` 前写 `f = None` 再 `if f is not None: f.close()`，要嘛直接用第 23 页的 **`with open(...) as f:`**（首选！）。

---

## 第 17 页

> 原文：执行结果：  
> 实时效果反馈  
> 1. 如下关于异常机制的代码，执行结果正确的是：

（接第 16 页 `test01()` 开头：）
```python
def test01():
    print("step1")
    try:
        x = 3/0
        # return "a"
    except:
        print("step2")
        print("异常：0不能做除数")
        #return "b"
    finally:
        print("step4")
        #return "d"
    print("step5")
    return "e"         #一般不要将return语句放到try、except、else、finally块中，会发生一些意想不到的错误。建议放到方法最后。
print(test01())
```

```text
step1
step2
异常：0不能做除数
step4
step5
e
```

- **精讲**：特别提醒一个臭名昭著的陷阱：如果 `finally` 里写了 `return`，它会**强行吞掉** `try`/`except` 里的异常和返回值！所以教材建议把 `return` 放最后非常合理。测验题代码见第 18 页。

---

## 第 18 页

> 原文：A step1 step2 step4 step5  
> B step2 step4 step5  
> C step1 step3 step4 step5  
> D step1 step2 step4  
> 答案 1=>B  
> 常见异常

```python
try:
    c = 3/0
    print("step1")
except BaseException as e:
    print("step2")
else:
    print("step3")
finally:
    print("step4")
print("step5")
```

- **精讲**：`c = 3/0` 立刻抛出异常，`print("step1")` 没机会执行，跳过 `else`，依次输出 `step2` → `step4` → `step5`。

---

## 第 19 页

> 原文：常见异常的解决  
> Python中的异常都派生自 `BaseException` 类，本节我们测试和列出常见的一些异常，方便初学者掌握。  
> 1 `SyntaxError`：语法错误  
> 2 `NameError`：尝试访问一个没有申明的变量  
> 3 `ZeroDivisionError`：除数为0错误（零除错误）  
> 4 `ValueError`：数值错误  
> 5 `TypeError`：类型错误  
> 6 `AttributeError`：访问对象的不存在的属性

```text
    int a =3
        ^
SyntaxError: invalid syntax

    print(a)
NameError: name 'a' is not defined

    a = 3/0
ZeroDivisionError: division by zero

    float("gaoqi")
ValueError: could not convert string to float: 'gaoqi'

    123+"abc"
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

- **精讲**：**ROS 2 排错映射**：
  - `AttributeError`：极常出现在把消息对象当字典用，或访问拼错的消息字段（如 `msg.linear_x` 而非 `msg.linear.x`）；
  - `ValueError`：参数解析失败、图像 `shape` 解包个数不对；
  - `TypeError`：给 `Twist` 字段赋了 `int` 而 ROS 2 要求 `float`（如 `msg.linear.x = 1` 在 `rclpy` 中会报 `TypeError`/断言错，必须写 `1.0`！）。

---

## 第 20 页

> 原文：7 `IndexError`：索引越界异常  
> 8 `KeyError`：字典的关键字不存在  
> 常见异常汇总  
> 建议大家通读，把异常相关的单词背下来熟悉一下。这样可以克服“畏难情绪”。

```text
a=100
a.sayhi()
AttributeError: 'int' object has no attribute 'sayhi'

a = [4,5,6]
a[10]
IndexError: list index out of range

a = {'name':"gaoqi",'age':18}
a['salary']
KeyError: 'salary'
```

- **精讲**：防 `KeyError` 用 `d.get('salary', 0)`；防 `IndexError` 在读取 `LaserScan.ranges[i]` 前先确认 `len(scan.ranges) > 0`！

---

## 第 21 页

> 原文：常见异常汇总表（前半）：  
> `ArithmeticError` 所有数值计算错误的基类｜`AssertionError` 断言失败｜`AttributeError` 对象无此属性｜`BaseException` 所有异常基类｜`DeprecationWarning` 弃用警告｜`EnvironmentError` OS错误基类｜`EOFError` 到达EOF｜`Exception` 常规错误基类｜`FloatingPointError` 浮点错误｜`FutureWarning` 未来语义变更警告｜`GeneratorExit` 生成器退出｜`ImportError` 导入失败｜`IndentationError` 缩进错误｜`IndexError` 索引越界｜`IOError` I/O失败｜`KeyboardInterrupt` 用户中断（^C）｜`KeyError` 键不存在｜`LookupError` 无效查询基类｜`MemoryError` 内存溢出｜`NameError` 未声明变量｜`NotImplementedError` 方法未实现｜`OSError` 操作系统错误｜`OverflowError` 数值溢出｜`OverflowWarning` 旧长整型警告｜`PendingDeprecationWarning` 即将废弃警告｜`ReferenceError` 弱引用已回收｜`RuntimeError` 运行时错误｜`RuntimeWarning` 运行时警告｜`StandardError` 内建标准异常基类｜`StopIteration` 迭代器结束

- **精讲**：*Python 3 勘误*：此表混入了 Python 2 旧名词——**`StandardError`** 和 **`OverflowWarning`** 在 Python 3 中已移除；**`EnvironmentError`**、**`IOError`** 在 Python 3 中已合并为 **`OSError`** 的别名。另外请重点记住 **`KeyboardInterrupt`**（ROS 2 `Ctrl+C`）、**`ImportError` / `ModuleNotFoundError`**（ROS 2 未 `source install/setup.bash` 或 Conda 冲突最高频报错！）。

---

## 第 22 页

> 原文：常见异常汇总表（后半）：  
> `SyntaxError` 语法错误｜`SyntaxWarning` 语法警告｜`SystemError` 解释器系统错误｜`SystemExit` 解释器请求退出｜`TabError` Tab与空格混用｜`TypeError` 类型无效｜`UnboundLocalError` 访问未初始化局部变量｜`UnicodeDecodeError` Unicode解码错误｜`UnicodeEncodeError` Unicode编码错误｜`UnicodeError` Unicode相关错误｜`UnicodeTranslateError` Unicode转换错误｜`UserWarning` 用户警告｜`ValueError` 无效参数｜`Warning` 警告基类｜`WindowsError` 系统调用失败｜`ZeroDivisionError` 除/取模零  
> 实时效果反馈  
> 1. 如下异常信息对应的含义，说法错误的是：  
> A `SyntaxError`：语法错误  
> B `ZeroDivisionError`：0不能做除数  
> C `IndexError`：编码错误  
> D `IndentationError`：缩进错误  
> 答案 1=>C

- **精讲**：*Python 3 勘误*：`WindowsError` 在 Python 3 中也已并入 `OSError`。`UnicodeDecodeError` 在 Windows 上读取 UTF-8 的 ROS 2 YAML/Markdown 文件时超高频——解决办法就是永远显式传 **`encoding='utf-8'`**（详见第 11 篇《文件》）。

---

## 第 23 页

> 原文：`with`上下文管理  
> `finally` 块由于是否发生异常都会执行，通常我们放释放资源的代码。其实，我们可以通过 `with` 上下文管理，更方便的实现释放资源的操作。  
> `with` 上下文管理的语法结构如下：  
> `with` 上下文管理可以自动管理资源，在 `with` 代码块执行完毕后自动还原进入该代码之前的现场或上下文。不论何种原因跳出 `with` 块，不论是否有异常，总能保证资源正常释放。极大的简化了工作，在文件操作、网络通信相关的场合非常常用。  
> 【示例】 `with` 上下文管理文件操作  
> 执行结果：

```python
with context_expr [as var]:
    语句块
```

```python
with open("d:/bb.txt") as f:
    for line in f:
        print(line)
```

- **精讲**：`with` 底层依赖对象的 `__enter__()` 和 `__exit__()` 方法（上下文管理协议）。它彻底消灭了第 16 页那种忘记 `close()` 或 `f` 未定义的惨案！读 YAML 配置、写 CSV 实验日志、拿 `threading.Lock()` 互斥锁时一律用 `with`。

---

## 第 24 页

> 原文：实时效果反馈  
> 1. 如下关于 with上下文管理的代码，空白处填写的代码是：  
> A f f  
> B With f  
> C with file  
> D with f  
> 答案 1=>D  
> `traceback`模块和生成异常日志

（第 23 页输出：）
```text
gaoqi
sxt
baizhan
```

```python
_____ open("d:/bb.txt") as ____:
    for line in f:
        print(line)
```

- **精讲**：注意关键字 `with` 小写；若 `as` 后命名为 `f`，循环体里就用 `f`。

---

## 第 25 页

> 原文：【示例】使用 `traceback` 模块打印异常信息  
> 运行结果：  
> 【示例】使用 `traceback` 将异常信息写入日志文件

```python
import traceback
try:
    print("step1")
    num = 1/0
except:
    traceback.print_exc()
```

```text
step1
Traceback (most recent call last):
  File "...mypro_exception/my01.py", line 7, in <module>
    num = 1/0
ZeroDivisionError: division by zero
Process finished with exit code 0
```

- **精讲**：`traceback.print_exc()` 让你既**捕获了异常不崩**，又保留了**完整的出错行号与调用栈**。在 ROS 2 中，推荐配合节点日志器写成：`self.get_logger().error(traceback.format_exc())`（日志会自动带时间戳、节点名并落盘到 `~/.ros/log/`）。

---

## 第 26 页

> 原文：自定义异常类  
> 程序开发中，有时候我们也需要自己定义异常类。自定义异常类一般都是运行时异常，通常继承 `Exception` 或其子类即可。命名一般以 `Error` 、 `Exception` 为后缀。  
> 自定义异常由 `raise` 语句主动抛出。

```python
#coding=utf-8
import traceback
try:
    print("step1")
    num = 1/0
except:
    with open("d:/a.log","a") as f:
        traceback.print_exc(file=f)
```

- **精讲**：上方代码是第 25 页末尾示例的完整代码：用 `with open(..., "a")` 以追加模式写异常日志（在 Linux/ROS 2 下不要写死 `d:/a.log`，改用 `Path` 相对路径或 ROS 日志系统）。另注意 `"#coding=utf-8"` 在 Python 3 中已成为默认编码，通常无需再写。

---

## 第 27 页

> 原文：【示例】自定义异常类和`raise`语句  
> 执行结果：

```python
#测试自定义异常类
class AgeError(Exception):  #继承Exception
    def __init__(self,errorInfo):
        Exception.__init__(self)
        self.errorInfo = errorInfo
    def __str__(self):
        return str(self.errorInfo)+",年龄错误！应该在1-150之间"
############测试代码################
if __name__ == "__main__":   #如果为True，则模块是作为独立文件运行，可以执行测试代码
    age = int(input("输入一个年龄:"))
    if age<1 or age>150:
        raise AgeError(age)
    else:
        print("正常的年龄：",age)
```

- **精讲**：在现代 Python 3 中自定义异常其实可以极简：`class PatrolConfigError(Exception): pass`，然后直接 `raise PatrolConfigError(f"非法航点: {wp}")`（如需附加字段再用 `super().__init__(msg)`）。看到熟悉的 `if __name__ == "__main__":` 了吗？它将在第 12 篇《模块》详细讲解！

---

## 第 28 页

> 原文：自定义异常类一般都是运行时异常，通常继承 `Exception` 或其子类即可。命名一般以 `Error` 、 `Exception` 为后缀。  
> 自定义异常由 `raise` 语句主动抛出。  
> 实时效果反馈  
> 1. 如下关于自定义异常，说法错误的是：  
> A 自定义异常类一般都是运行时异常，通常继承 `Exception` 或其子类即可  
> B 自定义异常类命名一般以 `Error` 、 `Exception` 为后缀  
> C 自定义异常由 `raise` 语句主动抛出  
> D 自定义异常由 `except` 语句主动抛出  
> 答案 1=>D  
> Pycharm开发环境的调试 (debug)

（第 27 页输出：）
```text
输入一个年龄:200
Traceback (most recent call last):
  File "...mypro_exception/my10.py", line 16, in <module>
    raise AgeError(age)
__main__.AgeError: 200,年龄错误！应该在1-150之间
```

- **精讲**：区分动词：**`raise` 抛出异常，`except` 捕获异常**。

---

## 第 29 页

> 原文：1 进行调试的核心是设置断点。  
> 2 程序执行到断点时，暂时挂起，停止执行。就像看视频按下停止一样，我们可以详细的观看停止处的每一个细节。  
> 断点  
> 程序运行到此处，暂时挂起，停止执行。我们可以详细在此时观察程序的运行情况，方便做出进一步的判断。  
> 设置断点：在行号后面单击即可增加断点。在断点上再单击即可取消断点。  
> 进入调试视图  
> 我们通过如下三种方式都可以进入调试视图：  
> 1 单击工具栏上的按钮  
> 2 右键单击编辑区，点击： debug ‘模块名’  
> 3 快捷键： shift+F9

- **精讲**：学会断点调试，排错效率比满屏 `print("aaa")`、`print("bbb")` 高十倍！在 VS Code 中同样只需点行号左侧红点，按 `F5` 启动调试。*注：含 PyCharm 界面截图。*

---

## 第 30 页

> 原文：进入调试视图后，布局如下：  
> 1 左侧为“浏览帧”：调试器列出断点处，当前线程正在运行的方法，每个方法对应一个“栈帧”。最上面的是当前断点所处的方法。  
> 2 变量值观察区：调试器列出了断点处所在方法相关的变量值。我们可以通过它，查看变量的值的变化。  
> 调试操作区  
> | 中文名称 | 英文名称 | 说明 |
> | --- | --- | --- |
> | 单步调试：遇到函数跳过 | step over | 若当前执行的是一个函数，则会把这个函数当做整体一步执行完。不会进入这个函数内部 |
> | 单步调试：遇到函数进入 | step into | 若当前执行的是一个函数，则会进入这个函数内部 |
> | 跳出函数 | step out | 当单步执行到子函数内时，用step out就可以执行完子函数余下部分，并返回到上一层函数 |
> | 执行到光标处 | run to cursor | 一直执行，到光标处停止，用在循环内部时，点击一次就执行一个循环 |

- **精讲**：四个调试动作跨所有 IDE 通用（VS Code 里默认 `F10` Step Over、`F11` Step Into、`Shift+F11` Step Out、`F5` Continue）。在排查 `patrol_core` 纯 Python 算法模块时直接用 IDE 断点调试或 `pytest --pdb`，无需启动 Gazebo！*注：表格“图标”列为原 PDF 内嵌图标，纯文本未含图形。*

---

## 第 31 页

> ⚠️ **低文本截图页**：本页提取文本仅 `31`（2 字符，含 1 张图片，无正文文字）。

- **精讲**：承接第 30 页 PyCharm 调试操作区说明，原 PDF 第 31 页为调试界面收尾截图，请直接对照原 PDF 图片查看。

---

## 本篇速查表

| 主题 | 核心写法 | 避坑提醒 / ROS 2 对照 |
| --- | --- | --- |
| 基本结构 | `try / except SpecificError / else / finally` | **严禁滥用裸 `except:` 或 `except BaseException:`**（会吞掉 `Ctrl+C`！） |
| `KeyboardInterrupt` | `try: rclpy.spin(node)` / `except KeyboardInterrupt: pass` | 继承自 `BaseException` 而非 `Exception`；配合 `finally` 销毁节点 |
| 多异常顺序 | 先子类、后父类，末尾最多 `except Exception as e:` | `float("abc")` 抛 `ValueError` 而非 `TypeError` |
| 资源释放 | `with open(p, encoding="utf-8") as f:` | 彻底避免 `finally: f.close()` 报 `NameError` |
| 日志追踪 | `traceback.format_exc()` | 配合 `self.get_logger().error(...)` 保留完整栈 |
| 自定义异常 | `class XxxError(Exception): ...` + `raise` | `raise` 抛出、`except` 捕获；Python 3 中 `IOError`/`EnvironmentError`/`WindowsError` 已并入 `OSError` |
| 调试四键 | Step Over / Into / Out / Run to Cursor | VS Code `F10` / `F11` / `Shift+F11` + 断点红点 |

- **关联跳转**：[返回总索引](../00_PDF逐句精读总索引.md) ｜ 上一篇：[Python 09｜Anaconda开发环境](./python_09_Anaconda开发环境_精读.md) ｜ 下一篇：[Python 11｜文件](./python_11_文件_精读.md)
