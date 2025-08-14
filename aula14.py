# Formatando com a funcao format
# Tudo em python e um objeto 
# O objeto tem metodos 

a = 'A'
b = 'B'
c = 1.1
string = 'a={} b={} c={}'
formato = 'a={} b={} c={}'.format(a, b, c) # a b e c sao argumentos
formato_2 = string.format(a, b, c) # a b e c sao argumentos
string_2 = 'a={} b={} c={:.0f}'
# string_2 = 'a={} b={} c={:0.f} {}' essa caso nao iria pois o tamanho de chaves e maior que o formato
formato_3 = string_2.format(a, b, c)
string_3 = 'a={0} b={1} c={2:.0f} c={2:.2f}' # Os indices dentro dos colchetes indicam o parametro na ordem q aparece na funcao format
formato_4 = string_3.format(a, b, c)
string_4 = 'a={nome1}s b={nome2} c={nome3}'
formato_5 = string_4.format(
    nome1=a, nome2=b, nome3=c
    ) # Aqui estamos nomeando os parametros pra ficar mais facil de referenciar do que o 0 1 2 

print(formato)
print(formato_2)
print(formato_3)
print(formato_4)
print(formato_5)
