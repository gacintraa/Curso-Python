# dir, hasattr e getattr em python
# checa coisas dentro dos objetos

string = 'Gabriel'

print(string)

# coloca pra rodar com o debug e clica em "debug console" pra ficar mais facil

# dir: mostra os atributos dentro do objeto
# print(dir(string))

# hasattr: checa se o objeto tem o atributo
if hasattr(string, 'upper'):
    print('Existe')
    print(string.upper())

metodo = 'lower'
if hasattr(string, metodo):
    print('Existe tb')
    # print(string.metodo()) # nao funciona
    print(getattr(string, metodo)())