# try, except, else e finally 
# https://docs.python.org/pt-br/3/library/exceptions.html#built-in-exceptions

try:
    print('Abrir arquivo')
    8/0
except ZeroDivisionError:
    print('Dividiu por zero')
else: # Sera rodado somente se não der erro
    print('Não deu erro') 
finally: # Aqui sempre será executado mesmo se acontecer o erro 
    print('Fechar Arquivo')

# o finally garante que o código vai ser rodado mesmo se acontecer o erro